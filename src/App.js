import { DndContext } from '@dnd-kit/core';
import './App.css';
import Canvas from './components/Canvas';
import Sidebar from './components/Sidebar';
import { AppProvider, useApp } from './context/AppContext';

// Main App Layout with Drag & Drop
const AppLayout = () => {
    const { addDevice, loadPresetToCanvas } = useApp();

    const handleDragEnd = (event) => {
        const { active, over } = event;

        // Check if dropped over canvas
        if (over && over.id === 'canvas-dropzone') {
            const draggedItem = active.data.current;

            if (draggedItem.source === 'device') {
                // Create new device instance
                const newDevice = {
                    id: `${draggedItem.type}-${Date.now()}`,
                    type: draggedItem.type,
                    name: draggedItem.type === 'light' ? 'Light Bulb' : 'Ceiling Fan',
                    settings: draggedItem.type === 'light' ? { power: false, colorTemp: 'warm', brightness: 50 } : { power: false, speed: 50 },
                };
                addDevice(newDevice);
            } else if (draggedItem.source === 'preset') {
                // Load preset configuration
                loadPresetToCanvas(draggedItem.preset);
            }
        }
    };

    return (
        <DndContext onDragEnd={handleDragEnd}>
            <div className="app">
                <Sidebar />
                <Canvas />
            </div>
        </DndContext>
    );
};

// Root App Component
function App() {
    return (
        <AppProvider>
            <AppLayout />
        </AppProvider>
    );
}

export default App;
