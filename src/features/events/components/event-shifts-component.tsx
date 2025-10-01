import { Dialog, Loader, Table, Text, Modal } from "@mantine/core";
import useEventShifts from "../hooks/use-event-shifts";
import Shift from "src/types/shift";
import useDeleteEventShift from "../hooks/use-delete-shift";
import useAuth from "src/hooks/use-auth";
import Priviledge from "src/types/priviledge";
import queryClient from "src/lib/react-query";
import { useState } from "react";
import { useDisclosure } from "@mantine/hooks";
import useJoinShift from "../hooks/use-join-shift";
import { Button } from "@mantine/core";
import useShiftValidation from "src/features/shifts/hooks/use-shift-validation";
import ShiftTableRow from "src/features/shifts/components/ShiftTableRow";
import BulkEditControls from "src/features/shifts/components/BulkEditControls";
import DeleteShiftModal from "src/features/shifts/modals/delete-shift-modal";
import { toast } from "react-toastify";
import BulkShiftEditor from "./bulk-shift-edit";
import EditShiftForm from "src/features/events/components/edit-shift-form";

interface EventShiftsComponentProps {
  eventId: number;
  eventName?: string;
}

export default function EventShiftsComponent({ eventId, eventName }: EventShiftsComponentProps) {
  const { data, isLoading, isError, error } = useEventShifts(eventId);
  const joinShift = useJoinShift();
  const deleteShift = useDeleteEventShift();
  const { getPriviledge, getUserId, getUserRolles } = useAuth();
  const { getShiftButtonState } = useShiftValidation(data || []);

  const [bulkEditMode, setBulkEditMode] = useState(false);
  const [selectedShifts, setSelectedShifts] = useState<number[]>([]);
  const [selectedShift, setSelectedShift] = useState<Shift | null>(null);
  const [shiftToDelete, setShiftToDelete] = useState<Shift | null>(null);
  const [pendingRequests, setPendingRequests] = useState<Set<number>>(new Set());

  const [deleteConfirmOpened, { open: openDeleteConfirm, close: closeDeleteConfirm }] = useDisclosure(false);
  const [bulkEditOpened, { open: openBulkEdit, close: closeBulkEdit }] = useDisclosure(false);
  const [dialogOpened, { close: closeDialog }] = useDisclosure(false);

  const canEditShifts = getPriviledge() >= Priviledge.SuperUser;
  const canViewAssignedPersons = getPriviledge() >= Priviledge.SuperUser;
  const isOrdinaryUser = getPriviledge() < Priviledge.ShiftLeader;

  if (isLoading) return <Loader />;
  if (isError) return <p>{error.message}</p>;
  if (!data) return <p>?</p>;

  const invalidateShiftQuery = () => {
    queryClient.invalidateQueries({
      queryKey: ["event", "shifts", eventId],
    });
  };

  const getEnhancedShiftButtonState = (shift: Shift) => {
    if (pendingRequests.has(shift.id)) return "pending";
    const currentUserId = getUserId();
    if (shift.userName === currentUserId) return "user-working";
    return getShiftButtonState(shift);
  };

  const getAvailableShiftForUser = () => {
    if (!isOrdinaryUser) return null;
    const userRoles = getUserRolles();
    return (
      data.find(
        (shift) =>
          getShiftButtonState(shift) === "available" && userRoles.includes(shift.roleName)
      ) || null
    );
  };

  const getUserAssignedShift = () => {
    if (!isOrdinaryUser) return null;
    const currentUserId = getUserId();
    return data.find((shift) => shift.userPhone === currentUserId) || null;
  };

  const toggleBulkMode = () => {
    setBulkEditMode(!bulkEditMode);
    setSelectedShifts([]);
  };

  const handleShiftSelect = (shiftId: number) => {
    setSelectedShifts((prev) =>
      prev.includes(shiftId) ? prev.filter((id) => id !== shiftId) : [...prev, shiftId]
    );
  };

  const handleSelectAll = () => {
    if (selectedShifts.length === data.length) {
      setSelectedShifts([]);
    } else {
      setSelectedShifts(data.map((shift) => shift.id));
    }
  };

  const handleJoinClick = (shift: Shift) => {
    setPendingRequests((prev) => new Set(prev).add(shift.id));

    joinShift.mutate(shift.id, {
      onSuccess: () => {
        toast.success("Forespørsel om å bli med i vakt sendt!");
        invalidateShiftQuery();
      },
      onError: () => {
        toast.error("Kunne ikke sende forespørsel. Vennligst prøv igjen.");
        setPendingRequests((prev) => {
          const newSet = new Set(prev);
          newSet.delete(shift.id);
          return newSet;
        });
      },
    });
  };

  const handleSimpleJoinClick = () => {
    const availableShift = getAvailableShiftForUser();
    if (availableShift) handleJoinClick(availableShift);
  };

  const handleEditClick = (shift: Shift) => {
    setSelectedShift(shift);
  };

  const handleDeleteClick = (shift: Shift) => {
    setShiftToDelete(shift);
    openDeleteConfirm();
  };

  const confirmDelete = () => {
    if (shiftToDelete) {
      deleteShift.mutate(shiftToDelete.id, {
        onSuccess: () => {
          invalidateShiftQuery();
          closeDeleteConfirm();
          setShiftToDelete(null);
        },
      });
    }
  };

  const handleBulkEditSuccess = () => {
    setBulkEditMode(false);
    setSelectedShifts([]);
  };

  return (
    <div>
      {isOrdinaryUser ? (
        <div style={{ textAlign: "center", padding: "2rem" }}>
          {(() => {
            const assignedShift = getUserAssignedShift();
            const availableShift = getAvailableShiftForUser();
            const hasPendingRequest = availableShift && pendingRequests.has(availableShift.id);

            if (assignedShift) {
              return (
                <Button disabled color="green" size="lg" variant="filled">
                  Du jobber
                </Button>
              );
            } else if (hasPendingRequest) {
              return (
                <Button disabled color="yellow" size="lg">
                  Venter på svar
                </Button>
              );
            } else if (availableShift) {
              return (
                <Button onClick={handleSimpleJoinClick} size="lg">
                  Meld på vakt
                </Button>
              );
            } else {
              return (
                <Text size="lg" c="dimmed">
                  Arrangementet er fullt - ingen ledige vakter for dine roller
                </Text>
              );
            }
          })()}
        </div>
      ) : (
        <>
          <BulkEditControls
            bulkEditMode={bulkEditMode}
            selectedShifts={selectedShifts}
            data={data}
            canEditShifts={canEditShifts}
            onToggleBulkMode={toggleBulkMode}
            onSelectAll={handleSelectAll}
            onOpenBulkEdit={openBulkEdit}
          />

          <Table>
            <Table.Thead>
              <Table.Tr>
                {bulkEditMode && <Table.Th>Velg</Table.Th>}
                <Table.Th>Tid</Table.Th>
                <Table.Th>Rolle</Table.Th>
                <Table.Th>Status</Table.Th>
                <Table.Th></Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {data.map((shift) => (
                <ShiftTableRow
                  key={shift.id}
                  shift={shift}
                  buttonState={getEnhancedShiftButtonState(shift)}
                  isSelected={selectedShifts.includes(shift.id)}
                  bulkEditMode={bulkEditMode}
                  canEditShifts={canEditShifts}
                  canViewAssignedPersons={canViewAssignedPersons}
                  onJoinClick={handleJoinClick}
                  onEditClick={handleEditClick}
                  onDeleteClick={handleDeleteClick}
                  onShiftSelect={handleShiftSelect}
                />
              ))}
            </Table.Tbody>
          </Table>
          
          <BulkShiftEditor
            shifts={data}
            selectedShiftIds={selectedShifts}
            eventId={eventId}
            opened={bulkEditOpened}
            onClose={closeBulkEdit}
            onSuccess={handleBulkEditSuccess}
          />

          <DeleteShiftModal
            opened={deleteConfirmOpened}
            onClose={() => {
              closeDeleteConfirm();
              setShiftToDelete(null);
            }}
            shiftToDelete={shiftToDelete}
            eventName={eventName}
            onConfirm={confirmDelete}
            isLoading={deleteShift.isPending}
          />

          <Modal
            opened={!!selectedShift}
            onClose={() => setSelectedShift(null)}
            title="Rediger vakt"
            size="sm"
            radius="md"
          >
            {selectedShift && (
              <EditShiftForm
                shift={selectedShift}
                onSuccess={() => {
                  setSelectedShift(null);
                  invalidateShiftQuery();
                }}
              />
            )}
          </Modal>
        </>
      )}

      <Dialog opened={dialogOpened} withCloseButton onClose={closeDialog} size="lg" radius="md">
        <Text>Forespørsel sendt</Text>
      </Dialog>
    </div>
  );
}
