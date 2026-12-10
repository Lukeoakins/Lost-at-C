const IMAGES = {
  1: require("../../assets/Kids Drawing and Painting Weekend Class at Sunny Art Centre.png"),
  3: require("../../assets/Sensory Stay and Play at Pimlico Library.png"),
  5: require("../../assets/Story and Colour Sessions at Paddington Children’s Library.png"),
};
export function getActivityImage(activityId) {
  return IMAGES[String(activityId)] ?? null;
}