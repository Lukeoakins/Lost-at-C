export const PLACE_FILTERS = [
  { key: "has_trained_staff", label: "Trained staff" },
  { key: "has_step_free_access", label: "Step-free access" },
  { key: "has_quiet_environment", label: "Quiet environment" },
  { key: "has_communication_support", label: "Communication support" },
  { key: "has_low_sensory_environment", label: "Low sensory environment" },
  { key: "is_small_group", label: "Group setting" },

];

export function filterPlaces(places, activeFilter) {
  if (!activeFilter) {
    return places;
  }

  return places.filter(
    (place) => place.place_listing?.[activeFilter] === true
  );
}