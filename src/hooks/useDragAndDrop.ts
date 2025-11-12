import { useCallback, useRef, useState } from 'react';

export type DragState = {
  draggingId: string | null;
  overColumnId: string | null;
  overIndex: number | null;
};

export const useDragAndDrop = () => {
  const [state, setState] = useState<DragState>({ draggingId: null, overColumnId: null, overIndex: null });
  const dragNodeRef = useRef<HTMLElement | null>(null);

  const handlePointerDown = useCallback((e: React.PointerEvent, id: string) => {
    const node = e.currentTarget as HTMLElement;
    dragNodeRef.current = node;
    node.setPointerCapture(e.pointerId);
    setState((s) => ({ ...s, draggingId: id }));
    node.style.transition = 'transform 0.12s';
    node.style.transform = 'rotate(5deg) scale(1.05)';
    node.style.zIndex = '1000';
    node.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
  }, []);

  const handlePointerUp = useCallback(
    (e: React.PointerEvent, onDrop: (id: string | null, columnId: string | null, index: number | null) => void) => {
      const id = state.draggingId;
      onDrop(id, state.overColumnId, state.overIndex);
      if (dragNodeRef.current) {
        try {
          dragNodeRef.current.releasePointerCapture(e.pointerId);
        } catch {}
        dragNodeRef.current.style.transform = '';
        dragNodeRef.current.style.zIndex = '';
        dragNodeRef.current.style.boxShadow = '';
        dragNodeRef.current = null;
      }
      setState({ draggingId: null, overColumnId: null, overIndex: null });
    },
    [state]
  );

  const setDragOver = useCallback((columnId: string | null, index: number | null) => {
    setState((s) => ({ ...s, overColumnId: columnId, overIndex: index }));
  }, []);

  // keyboard handlers for a card (Space to pick/drop; arrows move)
  const handleCardKeyDown = useCallback(
    (e: React.KeyboardEvent, id: string, moveLeft: () => void, moveRight: () => void) => {
      if (e.code === 'Space') {
        e.preventDefault();
        // toggle pick up / drop
        setState((s) => ({ ...s, draggingId: s.draggingId ? null : id }));
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        moveLeft();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        moveRight();
      } else if (e.code === 'Enter') {
        e.preventDefault();
        // Drop is handled by higher-level component when pressing Enter
        setState({ draggingId: null, overColumnId: null, overIndex: null });
      }
    },
    []
  );

  return {
    state,
    handlePointerDown,
    handlePointerUp,
    setDragOver,
    handleCardKeyDown
  };
};
