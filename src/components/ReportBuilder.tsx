import React, { useState } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { motion } from 'framer-motion';
import { Plus, Grid, BarChart3, PieChart, LineChart, Table, FileText, Download, Save, Eye } from 'lucide-react';
import { BoltCard } from './ui/BoltCard';

interface Widget {
  id: string;
  type: 'chart' | 'table' | 'text' | 'kpi';
  title: string;
  config: any;
  position: { x: number; y: number; width: number; height: number };
}

interface ReportTemplate {
  id: string;
  name: string;
  description: string;
  widgets: Widget[];
}

const widgetTypes = [
  { id: 'line-chart', name: 'Line Chart', icon: LineChart, type: 'chart' },
  { id: 'bar-chart', name: 'Bar Chart', icon: BarChart3, type: 'chart' },
  { id: 'pie-chart', name: 'Pie Chart', icon: PieChart, type: 'chart' },
  { id: 'data-table', name: 'Data Table', icon: Table, type: 'table' },
  { id: 'text-box', name: 'Text Box', icon: FileText, type: 'text' },
  { id: 'kpi-card', name: 'KPI Card', icon: Grid, type: 'kpi' },
];

const defaultTemplates: ReportTemplate[] = [
  {
    id: 'executive-summary',
    name: 'Executive Summary',
    description: 'High-level overview with key metrics and trends',
    widgets: [],
  },
  {
    id: 'campaign-performance',
    name: 'Campaign Performance',
    description: 'Detailed campaign analysis and ROI metrics',
    widgets: [],
  },
  {
    id: 'monthly-report',
    name: 'Monthly Report',
    description: 'Comprehensive monthly performance report',
    widgets: [],
  },
];

export const ReportBuilder: React.FC = () => {
  const [selectedTemplate, setSelectedTemplate] = useState<ReportTemplate | null>(null);
  const [widgets, setWidgets] = useState<Widget[]>([]);
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    if (result.source.droppableId === 'widget-palette' && result.destination.droppableId === 'canvas') {
      // Add new widget to canvas
      const widgetType = widgetTypes.find(w => w.id === result.draggableId);
      if (widgetType) {
        const newWidget: Widget = {
          id: `${result.draggableId}-${Date.now()}`,
          type: widgetType.type as any,
          title: widgetType.name,
          config: {},
          position: { x: 0, y: widgets.length * 200, width: 400, height: 200 },
        };
        setWidgets(prev => [...prev, newWidget]);
      }
    }
  };

  const saveReport = () => {
    const report: ReportTemplate = {
      id: `custom-${Date.now()}`,
      name: `Custom Report ${new Date().toLocaleDateString()}`,
      description: 'Custom report built with drag-and-drop',
      widgets,
    };
    
    // Save to localStorage (in real app, this would be an API call)
    const savedReports = JSON.parse(localStorage.getItem('saved-reports') || '[]');
    savedReports.push(report);
    localStorage.setItem('saved-reports', JSON.stringify(savedReports));
    
    alert('Report saved successfully!');
  };

  const exportReport = (format: 'pdf' | 'ppt' | 'png') => {
    // Mock export functionality
    alert(`Exporting report as ${format.toUpperCase()}...`);
  };

  if (isPreviewMode) {
    return (
      <BoltCard>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-neutral-900">Report Preview</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => exportReport('pdf')}
              className="px-3 py-1 bg-red-600 text-white rounded text-sm hover:bg-red-700"
            >
              Export PDF
            </button>
            <button
              onClick={() => exportReport('ppt')}
              className="px-3 py-1 bg-orange-600 text-white rounded text-sm hover:bg-orange-700"
            >
              Export PPT
            </button>
            <button
              onClick={() => setIsPreviewMode(false)}
              className="px-3 py-1 bg-gray-600 text-white rounded text-sm hover:bg-gray-700"
            >
              Edit Mode
            </button>
          </div>
        </div>
        
        <div className="bg-white p-8 min-h-96 border-2 border-dashed border-neutral-200 rounded-lg">
          {widgets.map(widget => (
            <div
              key={widget.id}
              className="mb-6 p-4 border border-neutral-200 rounded-lg"
              style={{ width: widget.position.width, height: widget.position.height }}
            >
              <h4 className="font-medium text-neutral-900 mb-2">{widget.title}</h4>
              <div className="bg-neutral-100 h-full rounded flex items-center justify-center text-neutral-500">
                {widget.type === 'chart' && <BarChart3 className="h-12 w-12" />}
                {widget.type === 'table' && <Table className="h-12 w-12" />}
                {widget.type === 'text' && <FileText className="h-12 w-12" />}
                {widget.type === 'kpi' && <Grid className="h-12 w-12" />}
              </div>
            </div>
          ))}
        </div>
      </BoltCard>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Widget Palette */}
      <BoltCard className="lg:col-span-1">
        <h3 className="text-lg font-semibold text-neutral-900 mb-4">Widget Palette</h3>
        
        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="widget-palette">
            {(provided) => (
              <div {...provided.droppableProps} ref={provided.innerRef} className="space-y-2">
                {widgetTypes.map((widget, index) => (
                  <Draggable key={widget.id} draggableId={widget.id} index={index}>
                    {(provided, snapshot) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        {...provided.dragHandleProps}
                        className={`p-3 border border-neutral-200 rounded-lg cursor-move transition-colors ${
                          snapshot.isDragging ? 'bg-blue-50 border-blue-300' : 'hover:bg-neutral-50'
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <widget.icon className="h-4 w-4 text-neutral-600" />
                          <span className="text-sm font-medium text-neutral-900">{widget.name}</span>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>

        <div className="mt-6">
          <h4 className="text-sm font-medium text-neutral-900 mb-2">Templates</h4>
          <div className="space-y-2">
            {defaultTemplates.map(template => (
              <button
                key={template.id}
                onClick={() => setSelectedTemplate(template)}
                className="w-full text-left p-2 border border-neutral-200 rounded hover:bg-neutral-50"
              >
                <div className="text-sm font-medium text-neutral-900">{template.name}</div>
                <div className="text-xs text-neutral-600">{template.description}</div>
              </button>
            ))}
          </div>
        </div>
      </BoltCard>

      {/* Canvas */}
      <BoltCard className="lg:col-span-3">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-neutral-900">Report Canvas</h3>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsPreviewMode(true)}
              className="flex items-center gap-1 px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700"
            >
              <Eye className="h-4 w-4" />
              Preview
            </button>
            <button
              onClick={saveReport}
              className="flex items-center gap-1 px-3 py-1 bg-green-600 text-white rounded text-sm hover:bg-green-700"
            >
              <Save className="h-4 w-4" />
              Save
            </button>
          </div>
        </div>

        <DragDropContext onDragEnd={handleDragEnd}>
          <Droppable droppableId="canvas">
            {(provided, snapshot) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className={`min-h-96 border-2 border-dashed rounded-lg p-4 transition-colors ${
                  snapshot.isDraggingOver ? 'border-blue-400 bg-blue-50' : 'border-neutral-300'
                }`}
              >
                {widgets.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-96 text-neutral-500">
                    <Plus className="h-12 w-12 mb-3" />
                    <p className="text-lg font-medium">Drag widgets here to build your report</p>
                    <p className="text-sm">Start by dragging charts, tables, or text boxes from the palette</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {widgets.map((widget, index) => (
                      <motion.div
                        key={widget.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 border border-neutral-200 rounded-lg bg-white relative group"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <input
                            type="text"
                            value={widget.title}
                            onChange={(e) => {
                              setWidgets(prev => prev.map(w => 
                                w.id === widget.id ? { ...w, title: e.target.value } : w
                              ));
                            }}
                            className="font-medium text-neutral-900 bg-transparent border-none focus:outline-none focus:bg-neutral-50 rounded px-1"
                          />
                          <button
                            onClick={() => setWidgets(prev => prev.filter(w => w.id !== widget.id))}
                            className="opacity-0 group-hover:opacity-100 text-red-500 hover:text-red-700 text-sm"
                          >
                            Remove
                          </button>
                        </div>
                        
                        <div 
                          className="bg-neutral-100 rounded flex items-center justify-center text-neutral-500"
                          style={{ height: widget.position.height - 60 }}
                        >
                          {widget.type === 'chart' && <BarChart3 className="h-8 w-8" />}
                          {widget.type === 'table' && <Table className="h-8 w-8" />}
                          {widget.type === 'text' && <FileText className="h-8 w-8" />}
                          {widget.type === 'kpi' && <Grid className="h-8 w-8" />}
                          <span className="ml-2 text-sm">{widget.type}</span>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </BoltCard>
    </div>
  );
};