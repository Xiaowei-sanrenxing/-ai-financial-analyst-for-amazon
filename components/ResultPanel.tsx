import React, { useState } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import type { AnalysisResult } from '../types';
import { Loader } from './ui/UILoader';
import { MarkdownRenderer } from './ui/MarkdownRenderer';
import { UnitProfitabilityChart } from './charts/UnitProfitabilityChart';
import { CashFlowCycleChart } from './charts/CashFlowCycleChart';
import { CapitalAnalysisChart } from './charts/CapitalAnalysisChart';
import { UIExportButton } from './ui/UIExportButton';

interface ResultPanelProps {
  result: AnalysisResult | null;
  isLoading: boolean;
  error: string | null;
}

export const ResultPanel: React.FC<ResultPanelProps> = ({ result, isLoading, error }) => {
  const [isExporting, setIsExporting] = useState(false);
  
  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-2xl shadow-lg shadow-stone-200/50 p-8 min-h-[600px]">
        <Loader />
        <p className="mt-4 text-stone-600 font-semibold animate-pulse">Generating Expert Analysis...</p>
        <p className="mt-2 text-sm text-stone-500">Please wait, our AI analyst is crunching the numbers.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-white rounded-2xl shadow-lg shadow-stone-200/50 p-8 min-h-[600px]">
        <div className="text-red-500 bg-red-100 p-4 rounded-lg border border-red-200">
          <h3 className="font-bold">An Error Occurred</h3>
          <p className="text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="flex flex-col items-center justify-center text-center h-full bg-white rounded-2xl shadow-lg shadow-stone-200/50 p-8 min-h-[600px]">
        <div className="bg-orange-100 p-4 rounded-full mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
        </div>
        <h2 className="text-2xl font-bold text-stone-700">Financial Analysis Report</h2>
        <p className="mt-2 text-stone-500 max-w-md">
          Enter your product's financial data on the left and click "Generate Analysis" to receive an expert-level report on profitability, cash flow, and key risks.
        </p>
      </div>
    );
  }

  const handleExport = async () => {
    if (!result || isExporting) return;
    setIsExporting(true);

    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        const dashboardElement = document.getElementById('financial-dashboard');
        const reportElement = document.getElementById('detailed-report');

        if (!dashboardElement || !reportElement) {
            throw new Error("Exportable elements not found in the DOM.");
        }
        
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const margin = 15;
        const contentWidth = pdfWidth - margin * 2;
        const maxContentHeight = pdfHeight - margin * 2 - 25;
        
        // 优化canvas配置，确保中文字符正确渲染
        const canvasOptions = { 
            scale: 2, // 降低scale以提高性能
            backgroundColor: '#ffffff', 
            useCORS: true,
            allowTaint: true,
            logging: false,
            removeContainer: true,
            letterRendering: true, // 改善文字渲染
            foreignObjectRendering: false // 禁用外部对象渲染避免字体问题
        };
        
        // 创建封面页 - 使用纯Canvas方式避免字体问题
        const createCoverCanvas = () => {
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d')!;
            canvas.width = 794; // A4 width in pixels at 96 DPI
            canvas.height = 1123; // A4 height in pixels at 96 DPI
            
            // 设置背景
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // 绘制标题（英文替代中文避免字体问题）
            ctx.fillStyle = '#333333';
            ctx.font = 'bold 36px Arial, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('AI Financial Analysis Report', canvas.width / 2, 200);
            
            // 产品名称
            const productName = result?.markdownReport?.match(/# 🔍 (.+?) 财务健康诊断报告/)?.[1] || '产品分析';
            ctx.font = '24px Arial, sans-serif';
            ctx.fillText(`Product: ${productName}`, canvas.width / 2, 280);
            
            // 生成日期
            const currentDate = new Date().toLocaleDateString('en-US');
            ctx.font = '18px Arial, sans-serif';
            ctx.fillText(`Generated: ${currentDate}`, canvas.width / 2, 360);
            
            // 说明文字
            ctx.font = '14px Arial, sans-serif';
            ctx.fillText('Generated by AI Financial Analysis System', canvas.width / 2, 440);
            
            return canvas.toDataURL('image/png', 0.95);
        };
        
        // 添加封面页
        const coverImgData = createCoverCanvas();
        pdf.addImage(coverImgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        
        // 图表页面
        pdf.addPage();
        const dashboardCanvas = await html2canvas(dashboardElement, canvasOptions);
        const dashboardImgData = dashboardCanvas.toDataURL('image/png', 0.95);
        const dashboardImgHeight = (dashboardCanvas.height * contentWidth) / dashboardCanvas.width;
        
        // 添加页面标题（英文）
        pdf.setFontSize(18);
        pdf.setFont('helvetica', 'bold');
        pdf.text('Financial Analysis Charts', margin, 25);
        
        if (dashboardImgHeight > maxContentHeight) {
            const scaleFactor = maxContentHeight / dashboardImgHeight;
            const scaledWidth = contentWidth * scaleFactor;
            const scaledHeight = maxContentHeight;
            const offsetX = (contentWidth - scaledWidth) / 2;
            pdf.addImage(dashboardImgData, 'PNG', margin + offsetX, 35, scaledWidth, scaledHeight);
        } else {
            pdf.addImage(dashboardImgData, 'PNG', margin, 35, contentWidth, dashboardImgHeight);
        }
        
        // 报告页面 - 完全使用图像方式避免字体问题
        const reportCanvas = await html2canvas(reportElement, canvasOptions);
        const reportImgData = reportCanvas.toDataURL('image/png', 0.95);
        const reportImgHeight = (reportCanvas.height * contentWidth) / reportCanvas.width;
        
        const pagesNeeded = Math.ceil(reportImgHeight / maxContentHeight);
        
        for (let pageIndex = 0; pageIndex < pagesNeeded; pageIndex++) {
            pdf.addPage();
            
            // 页面标题（英文）
            pdf.setFontSize(18);
            pdf.setFont('helvetica', 'bold');
            if (pageIndex === 0) {
                pdf.text('Detailed Analysis Report', margin, 25);
            } else {
                pdf.text(`Detailed Analysis Report (Page ${pageIndex + 1})`, margin, 25);
            }
            
            const startY = pageIndex * maxContentHeight;
            const endY = Math.min(startY + maxContentHeight, reportImgHeight);
            const currentPageHeight = endY - startY;
            
            if (currentPageHeight > 0) {
                const sourceStartY = (startY * reportCanvas.height) / reportImgHeight;
                const sourceHeight = (currentPageHeight * reportCanvas.height) / reportImgHeight;
                
                const tempCanvas = document.createElement('canvas');
                const tempCtx = tempCanvas.getContext('2d')!;
                tempCanvas.width = reportCanvas.width;
                tempCanvas.height = sourceHeight;
                
                const img = new Image();
                await new Promise<void>((resolve) => {
                    img.onload = () => {
                        tempCtx.drawImage(
                            img,
                            0, sourceStartY, reportCanvas.width, sourceHeight,
                            0, 0, tempCanvas.width, tempCanvas.height
                        );
                        resolve();
                    };
                    img.src = reportImgData;
                });
                
                const croppedImgData = tempCanvas.toDataURL('image/png', 0.95);
                pdf.addImage(croppedImgData, 'PNG', margin, 35, contentWidth, currentPageHeight);
            }
        }
        
        // 添加页脚（英文）
        const totalPagesCount = pdf.getNumberOfPages();
        for (let i = 1; i <= totalPagesCount; i++) {
            pdf.setPage(i);
            pdf.setFontSize(8);
            pdf.setFont('helvetica', 'normal');
            pdf.text(`Page ${i} of ${totalPagesCount}`, pdfWidth - margin, pdfHeight - 8, { align: 'right' });
            
            if (i > 1) {
                pdf.text('AI Financial Analysis System', margin, pdfHeight - 8);
            }
        }
        
        pdf.save('financial-analysis-report.pdf');

    } catch (err) {
        console.error("Failed to export PDF:", err);
        alert('PDF导出失败，请稍后重试。错误: ' + (err as Error).message);
    } finally {
        setIsExporting(false);
    }
  };
  
  return (
    <div className="bg-white rounded-2xl shadow-lg shadow-stone-200/50 p-6 sm:p-8">
      <div className="flex justify-between items-center mb-6 border-b border-stone-200 pb-4">
        <h2 className="text-2xl font-bold text-stone-800">Analysis Dashboard</h2>
        <UIExportButton onClick={handleExport} isLoading={isExporting} />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 items-start">
        
        <div id="financial-dashboard" className="xl:col-span-1 space-y-6">
          <UnitProfitabilityChart data={result.chartData.unitProfitability} />
          <CashFlowCycleChart data={result.chartData.cashFlowCycle} />
          <CapitalAnalysisChart data={result.chartData.capitalAnalysis} />
        </div>

        <div id="detailed-report" className="xl:col-span-2">
           <MarkdownRenderer content={result.markdownReport} />
        </div>

      </div>
    </div>
  );
};