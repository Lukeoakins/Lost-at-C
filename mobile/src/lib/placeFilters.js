export const PLACE_FILTERS = [
  { key: "has_trained_staff", label: "Trained staff", icon: require("../../assets/trained-staff.png") },
  { key: "has_step_free_access", label: "Step-free access", icon: require("../../assets/step-free.png") },
  { key: "has_quiet_environment", label: "Quiet environment", icon: require("../../assets/quiet-spaces.png") },
  { key: "has_communication_support", label: "Comm. support", icon: require("../../assets/communication.png") },
  { key: "has_low_sensory_environment", label: "Low sensory", icon: require("../../assets/low-sensory.png") },
  { key: "is_small_group", label: "Group setting", icon: require("../../assets/small-group.png") },
];

export function filterPlaces(places, activeFilter) {
  if (!activeFilter) {
    return places;
  }

  return places.filter(
    (place) => place.place_listing?.[activeFilter] === true
  );
}