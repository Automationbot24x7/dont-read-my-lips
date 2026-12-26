// What to do when the engine cannot read you well. The names are the validation codes of the SmartSpectra SDK.
export const ADVICE = {
  NoFaceFound: 'I cannot see a face. Sit in front of the camera.',
  MultipleFacesFound: 'I see more than one face. One of you has to leave the stage.',
  FaceNotCentered: 'Move to the middle of the picture.',
  FaceTooClose: 'A little further back, please.',
  FaceTooFar: 'A little closer, please.',
  FaceTooHigh: 'Sit a little lower, or tilt the screen back.',
  FaceTooLow: 'Sit a little higher, or tilt the screen forward.',
  FaceNotForward: 'Look at the screen.',
  ChestNotVisible: 'Sit further back, until the camera sees your shoulders.',
  TooDark: 'More light on your face, please.',
  TooBright: 'Too much light on your face.',
  ExcessiveMotion: 'Sit still for a moment.',
  FrameRateTooLow: 'This computer is very busy. Close a program or two if you can.',
};
