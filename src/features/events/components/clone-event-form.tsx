import { Button, Fieldset, TextInput, Group } from "@mantine/core";
import { DatePickerInput, TimeInput } from "@mantine/dates";
import { useForm } from "@mantine/form";
import useEvent from "../hooks/use-event";
import useCloneEvent from "../hooks/use-clone-event";
import useAuth from "src/hooks/use-auth";
import { atHM, timeToMinutes, addMinutesToTime } from "src/util/date-format"; 

type CloneEventFormProps = {
  eventId: number;
  onSuccess: (id: number) => void;
};

function setHM(date: Date, hhmm: string) {
  const [h, m] = (hhmm || "00:00").split(":").map(Number);
  return atHM(date, h ?? 0, m ?? 0);
}

export default function CloneEventForm({ eventId, onSuccess }: CloneEventFormProps) {
  const { data: source, isLoading } = useEvent(eventId);
  const cloneEvent = useCloneEvent();
  const { getUserId } = useAuth();
 
  if (isLoading || !source) {
    return null;
  }

  const form = useForm({
    initialValues: {
      name: source.name,
      description: source.description ?? "",
      type: (source as any).eventType ?? (source as any).eventTypeDetails?.id ?? 0,
      dates: [] as Date[],
      startTime: "18:00",
      endTime: "23:59",
    },
    validate: {
      name: (value) => value.trim().length === 0 ? 'Navn er påkrevd' : null,
      dates: (value) => value.length === 0 ? 'Velg minst en dato' : null,
      startTime: (value) => {
        if (!value || !value.match(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
          return 'Ugyldig starttid format (HH:MM)';
        }
        return null;
      },
      endTime: (value, values) => {
        if (!value || !value.match(/^([01]?[0-9]|2[0-3]):[0-5][0-9]$/)) {
          return 'Ugyldig sluttid format (HH:MM)';
        }
        
        if (!values.startTime) return null; 
        
        const startMinutes = timeToMinutes(values.startTime);
        const endMinutes = timeToMinutes(value);
        
        if (endMinutes <= startMinutes) {
          return 'Sluttid må være etter starttid';
        }
        
        return null;
      },
    },
    validateInputOnBlur: true,
    validateInputOnChange: false,
  });

  const handleStartTimeBlur = () => {
    const startTime = form.values.startTime;
    const endTime = form.values.endTime;
    
    if (startTime && endTime) {
      const startMinutes = timeToMinutes(startTime);
      const endMinutes = timeToMinutes(endTime);
      
      if (startMinutes >= endMinutes) {
        const newEndTime = addMinutesToTime(startTime, 60); 
        form.setFieldValue('endTime', newEndTime);
      }
    }
  };

  const handleSubmit = async (values: typeof form.values) => {
    if (!values.dates.length) return;
    
    const common = {
      name: values.name,
      description: values.description?.trim() ?? "",
      eventTypeId: Number(values.type ?? 0),
      creator: getUserId(),
    };
    
    const results = await Promise.all(
      values.dates.map((date) => {
        const fromDate = setHM(date, values.startTime);
        const toDate = setHM(date, values.endTime);
       
        return cloneEvent.mutateAsync({
          sourceEventId: eventId,
          payload: { ...common, fromDate, toDate }
        });
      })
    );
    
    onSuccess(results[0].eventId);
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)} noValidate>
      <Fieldset radius="md">
        <TextInput 
          label="Navn" 
          required
          key={form.key('name')}
          {...form.getInputProps("name")} 
        />
        
        <TextInput 
          label="Beskrivelse" 
          key={form.key('description')}
          {...form.getInputProps("description")} 
        />
       
        <DatePickerInput
          type="multiple"
          label="Dato(er)"
          placeholder="Velg en eller flere datoer"
          required
          minDate={new Date()}
          key={form.key('dates')}
          {...form.getInputProps('dates')}
        />
       
        <Group grow mt="sm">
          <TimeInput
            label="Starttid"
            required
            key={form.key('startTime')}
            {...form.getInputProps('startTime')}
            onBlur={handleStartTimeBlur}
          />
          <TimeInput
            label="Sluttid"
            required
            key={form.key('endTime')}
            {...form.getInputProps('endTime')}
          />
        </Group>
      </Fieldset>
     
      <Button
        type="submit"
        mt="md"
        fullWidth
        disabled={!form.values.dates.length}
        loading={cloneEvent.isPending}
      >
        {form.values.dates.length > 1
          ? `Opprett ${form.values.dates.length} arrangementer med vakter`
          : "Kopier arrangement med vakter"}
      </Button>
    </form>
  );
}