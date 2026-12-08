export default function FilteredActivities(activities, searchString, filters) {

  return activities.filter(activity => {

    // This checks if the userinputs matches a serach, moved from the result page
      const matchesSearch = activity.activity_name
        .toLowerCase()
        .includes(searchString.toLowerCase());

      // Filtering list 
      const matchesFilters =
        (!filters.smallGroup || activity.activity_listing.is_small_group === true) &&
        (!filters.trainedStaff || activity.activity_listing.has_trained_staff  === true) &&
        (!filters.stepFree || activity.activity_listing.has_step_free_access  === true) &&
        (!filters.quietEnv || activity.activity_listing.has_quiet_environment === true) &&
        (!filters.communicationSupport || activity.activity_listing.has_communication_support === true) &&
        (!filters.lowSensory || activity.activity_listing.has_low_sensory_environment === true);

      return matchesSearch && matchesFilters;
    });
}