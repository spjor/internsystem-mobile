import { Button, Modal, Group, Stack } from "@mantine/core";
import { DateTimePicker } from "@mantine/dates";
import { useForm } from "@mantine/form";
import { useEffect } from "react";
import { updateEventShift } from "src/features/events/services/event-service";
import queryClient from "src/lib/react-query";
import Shift from "src/types/shift";
import { toast } from "react-toastify";

interface BulkShiftEditorProps {
  shifts: Shift[];
  selectedShiftIds: number[];
  eventId: number;
  opened: boolean;
  onClose: () => void;
  onSuccess?: () => void;
}

export default function BulkShiftEditor({ 
  shifts, 
  selectedShiftIds,
  eventId, 
  opened,
  onClose,
  onSuccess 
}: BulkShiftEditorProps) {
  
  const firstSelectedShift = shifts.find(s => selectedShiftIds.includes(s.id));
  
  const bulkForm = useForm({
    mode: "controlled",
    initialValues: {
      fromDate: firstSelectedShift?.fromDate || null as Date | null,
      toDate: firstSelectedShift?.toDate || null as Date | null,
    },
    validate: {
      fromDate: (value) => {
        if (!value) return "Starttidspunkt er påkrevd";
        return null;
      },
      toDate: (value, values) => {
        if (!value) return "Sluttidspunkt er påkrevd";
        if (!values.fromDate) return null;

        if (new Date(value).getTime() <= new Date(values.fromDate).getTime()) {
          return "Sluttidspunkt må være etter starttidspunkt";
        }
        return null;
      },
    },
    validateInputOnBlur: true,
    validateInputOnChange: true,
  });

  useEffect(() => {
    if (opened && selectedShiftIds.length > 0) {
      const firstShift = shifts.find(s => selectedShiftIds.includes(s.id));
      if (firstShift) {
        bulkForm.setValues({
          fromDate: new Date(firstShift.fromDate),
          toDate: new Date(firstShift.toDate)
        });
      }
    }
  }, [opened, selectedShiftIds]);

  const handleFromDateChange = (date: Date | null) => {
    bulkForm.setFieldValue("fromDate", date);
    
    if (date && bulkForm.values.toDate) {
      if (date.getTime() >= bulkForm.values.toDate.getTime()) {
        const newEndDate = new Date(date.getTime() + 60 * 60 * 1000);
        bulkForm.setFieldValue("toDate", newEndDate);
      }
    }
  };

  const handleBulkUpdate = async (values: typeof bulkForm.values) => {
    if (!values.fromDate || !values.toDate) return;

    const updatePromises = selectedShiftIds.map((shiftId) => {
      const shift = shifts.find((s) => s.id === shiftId);
      if (!shift) return Promise.resolve();

      return updateEventShift({
        id: shiftId,
        eventId: eventId,
        role: shift.role,
        userPhone: shift.userPhone,
        fromDate: values.fromDate!,
        toDate: values.toDate!,
      });
    });

    try {
      await Promise.all(updatePromises);
      queryClient.invalidateQueries({
        queryKey: ["event", "shifts", eventId],
      });
      toast.success(`${selectedShiftIds.length} vakter oppdatert!`);
      bulkForm.reset();
      onClose();
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error updating shifts:", error);
      toast.error("Kunne ikke oppdatere vakter. Vennligst prøv igjen.");
    }
  };

  const handleCancel = () => {
    bulkForm.reset();
    onClose();
  };

  return (
    <Modal 
      opened={opened} 
      onClose={handleCancel} 
      title={`Rediger ${selectedShiftIds.length} valgte vakter`}
      size="md"
    >
      <form onSubmit={bulkForm.onSubmit(handleBulkUpdate)} noValidate>
        <Stack gap="md">
          <DateTimePicker
            label="Ny starttid"
            placeholder="Velg dato og tid"
            valueFormat="DD/MM/YYYY HH:mm"
            required
            clearable
            {...bulkForm.getInputProps("fromDate")}
            onChange={handleFromDateChange}
          />

          <DateTimePicker
            label="Ny sluttid"
            placeholder="Velg dato og tid"
            valueFormat="DD/MM/YYYY HH:mm"
            required
            clearable
            {...bulkForm.getInputProps("toDate")}
            minDate={bulkForm.values.fromDate || undefined}
          />

          <Group justify="flex-end" mt="md">
            <Button 
              variant="outline" 
              color="red"
              onClick={handleCancel}
            >
              Avbryt
            </Button>
            <Button 
              type="submit"
              variant="filled"
              style={{
                backgroundColor: '#862e2e',
                color: 'white'
              }}
            >
              Oppdater {selectedShiftIds.length} vakter
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}