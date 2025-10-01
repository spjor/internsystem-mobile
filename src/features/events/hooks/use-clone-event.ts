import { useMutation } from "@tanstack/react-query";
import { cloneEvent } from "../services/event-service";

export default function useCloneEvent() {
    return useMutation({
        mutationFn: ({ sourceEventId, payload }: { 
            sourceEventId: number; 
            payload: Parameters<typeof cloneEvent>[1] 
        }) => cloneEvent(sourceEventId, payload),
    });
}