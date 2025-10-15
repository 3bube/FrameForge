import { create } from 'zustand';

interface EditorState {
  // Current project state
  projectName: string;
  isDirty: boolean;
  
  // Canvas state
  currentImage: string | null;
  layers: Layer[];
  
  // History
  history: HistoryItem[];
  historyIndex: number;
  
  // UI state
  isExporting: boolean;
  exportProgress: number;
  
  // Actions
  setProjectName: (name: string) => void;
  setCurrentImage: (image: string | null) => void;
  addLayer: (layer: Layer) => void;
  removeLayer: (id: string) => void;
  updateLayer: (id: string, updates: Partial<Layer>) => void;
  undo: () => void;
  redo: () => void;
  addToHistory: (item: HistoryItem) => void;
  setExporting: (isExporting: boolean, progress?: number) => void;
}

interface Layer {
  id: string;
  type: 'image' | 'text' | 'shape' | 'filter';
  name: string;
  visible: boolean;
  locked: boolean;
  opacity: number;
  data: any;
}

interface HistoryItem {
  action: string;
  timestamp: number;
  data: any;
}

export const useEditorStore = create<EditorState>((set, get) => ({
  // Initial state
  projectName: 'Untitled Project',
  isDirty: false,
  currentImage: null,
  layers: [],
  history: [],
  historyIndex: -1,
  isExporting: false,
  exportProgress: 0,
  
  // Actions
  setProjectName: (name) => set({ projectName: name, isDirty: true }),
  
  setCurrentImage: (image) => set({ currentImage: image }),
  
  addLayer: (layer) => set((state) => ({
    layers: [...state.layers, layer],
    isDirty: true
  })),
  
  removeLayer: (id) => set((state) => ({
    layers: state.layers.filter(l => l.id !== id),
    isDirty: true
  })),
  
  updateLayer: (id, updates) => set((state) => ({
    layers: state.layers.map(l => 
      l.id === id ? { ...l, ...updates } : l
    ),
    isDirty: true
  })),
  
  addToHistory: (item) => set((state) => {
    const newHistory = state.history.slice(0, state.historyIndex + 1);
    return {
      history: [...newHistory, item],
      historyIndex: newHistory.length
    };
  }),
  
  undo: () => set((state) => {
    if (state.historyIndex > 0) {
      return { historyIndex: state.historyIndex - 1 };
    }
    return state;
  }),
  
  redo: () => set((state) => {
    if (state.historyIndex < state.history.length - 1) {
      return { historyIndex: state.historyIndex + 1 };
    }
    return state;
  }),
  
  setExporting: (isExporting, progress = 0) => set({
    isExporting,
    exportProgress: progress
  })
}));
