export default function FilteredActivities(activities, searchString, filters) {

  return activities.filter((activity) => {
    const listing = activity.activity_listing || {}

    const matchActivityName =
      !searchString ||
      activity.activity_name.toLowerCase().includes(searchString.toLowerCase())

    const matchSmallGroup =
      !filters.smallGroup || listing.is_small_group === true

    const matchTrainedStaff =
      !filters.trainedStaff || listing.has_trained_staff === true

    const matchStepFree =
      !filters.stepFree || listing.has_step_free_access === true

    const matchQuietEnv =
      !filters.quietEnv || listing.has_quiet_environment === true

    const matchCommunicationSupport =
      !filters.communicationSupport || listing.has_communication_support === true

    const matchLowSensory =
      !filters.lowSensory || listing.has_low_sensory_environment === true

    return (
      matchActivityName &&
      matchSmallGroup &&
      matchTrainedStaff &&
      matchStepFree &&
      matchQuietEnv &&
      matchCommunicationSupport &&
      matchLowSensory
    )
  })
}