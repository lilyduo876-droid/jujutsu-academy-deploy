
// Jujutsu Academy - Knowledge Library
// Original educational content for the prototype.

export const knowledge = [
  {
    id: "atomic-structure",
    subject: "Chemistry",
    chapter: "Atomic Structure",
    topic: "Structure of an Atom",
    keywords: [
      "atom", "atomic structure", "proton",
      "neutron", "electron", "nucleus"
    ],
    explanation: `
An atom is the basic unit of an element.

It contains three main subatomic particles:

1. Protons: Positively charged particles found in the nucleus.
2. Neutrons: Neutral particles found in the nucleus.
3. Electrons: Negatively charged particles found around the nucleus.

The nucleus contains protons and neutrons.
Most of the atom's mass is concentrated in the nucleus.
    `,
    examples: [
      "A neutral atom has equal numbers of protons and electrons.",
      "The atomic number equals the number of protons."
    ]
  },


{
  id: "motion-basics",
  subject: "Physics",
  chapter: "Motion",
  topic: "Describing Motion",
  keywords: [
    "motion",
    "movement",
    "rest",
    "reference point",
    "position",
    "describe motion"
  ],
  explanation: `
WHAT IS MOTION?

An object is said to be in motion when its position changes with time relative to a chosen reference point.

An object is said to be at rest when its position does not change with time relative to that reference point.

REFERENCE POINT:

A reference point is a fixed object or location used to describe the position and motion of another object.

For example, a passenger sitting inside a moving bus is at rest relative to another passenger sitting beside them. However, the passenger is in motion relative to a person standing on the roadside.

This shows that motion and rest are relative concepts. The same object can be at rest relative to one reference point and in motion relative to another.

TYPES OF MOTION:

1. Translational motion: An object moves from one position to another. For example, a car moving along a straight road.

2. Rotational motion: An object rotates about an axis. For example, a spinning fan.

3. Circular motion: An object moves along a circular path. For example, the tip of a rotating clock hand.

UNIFORM AND NON-UNIFORM MOTION:

In uniform motion, an object covers equal distances in equal intervals of time.

In non-uniform motion, an object covers unequal distances in equal intervals of time, or its direction changes.

IMPORTANT IDEA:

To describe motion scientifically, we need to consider position, time, distance, displacement, speed, velocity and acceleration.
  `,
  examples: [
    "A passenger sitting in a moving bus is at rest relative to another passenger but moving relative to a roadside tree.",
    "A ceiling fan rotates about its central axis.",
    "A car travelling at a constant speed along a straight road demonstrates uniform motion."
  ]
},

{
  id: "distance-displacement",
  subject: "Physics",
  chapter: "Motion",
  topic: "Distance and Displacement",
  keywords: [
    "distance",
    "displacement",
    "path length",
    "shortest distance",
    "scalar",
    "vector",
    "difference between distance and displacement"
  ],
  explanation: `
DISTANCE:

Distance is the total length of the actual path travelled by an object.

It is a scalar quantity because it has magnitude but no direction.

SI unit: metre (m).

DISPLACEMENT:

Displacement is the change in position of an object in a particular direction.

It is a vector quantity because it has both magnitude and direction.

For straight-line motion in one direction:

Displacement = Final position - Initial position

SI unit: metre (m).

UNDERSTANDING THE DIFFERENCE:

Distance depends on the actual path followed by an object.

Displacement depends only on the initial and final positions.

Distance is always non-negative. The magnitude of displacement is never greater than the distance travelled.

WHEN DOES DISPLACEMENT BECOME ZERO?

If an object returns to its starting position, its displacement becomes zero even though it has travelled some distance.

WORKED EXAMPLE:

A student walks 5 metres east and then 3 metres west.

Total distance = 5 + 3 = 8 m.

Taking east as positive:

Displacement = 5 - 3 = 2 m east.

Therefore, distance is 8 m and displacement is 2 m east.
  `,
  examples: [
    "Walking one complete lap around a circular track brings a person back to the starting point. Distance is non-zero, but displacement is zero.",
    "A person walking 4 m north and then 3 m south covers 7 m, with a displacement of 1 m north.",
    "For motion in a straight line without changing direction, the magnitude of displacement equals distance."
  ]
},

{
  id: "speed-velocity",
  subject: "Physics",
  chapter: "Motion",
  topic: "Speed and Velocity",
  keywords: [
    "speed",
    "velocity",
    "average speed",
    "average velocity",
    "distance",
    "displacement",
    "speed formula",
    "velocity formula"
  ],
  explanation: `
SPEED:

Speed is the distance travelled by an object per unit time.

Formula:

Speed = Distance / Time

SI unit: metre per second (m/s).

Speed is a scalar quantity. It tells us how fast an object moves, without specifying its direction.

AVERAGE SPEED:

Average speed is the total distance travelled divided by the total time taken.

Average speed = Total distance / Total time

VELOCITY:

Velocity is the displacement of an object per unit time.

Formula:

Average velocity = Total displacement / Total time

SI unit: metre per second (m/s).

Velocity is a vector quantity because it includes direction.

UNIFORM SPEED AND UNIFORM VELOCITY:

An object has uniform speed when it covers equal distances in equal time intervals.

For straight-line motion in a fixed direction, constant velocity means both speed and direction remain unchanged.

KEY DIFFERENCE:

Speed describes how fast an object moves.

Velocity describes how fast and in which direction its position changes.

WORKED EXAMPLE:

A car travels 120 metres in 20 seconds.

Average speed = 120 / 20

Average speed = 6 m/s.

If the car travels 120 metres east in 20 seconds without changing direction:

Average velocity = 6 m/s east.
  `,
  examples: [
    "A car travelling 100 metres in 20 seconds has an average speed of 5 m/s.",
    "A vehicle moving at 10 m/s east has a velocity of 10 m/s east.",
    "An athlete completing one full lap of a circular track has a non-zero average speed but zero average velocity over the complete lap."
  ]
},

{
  id: "acceleration",
  subject: "Physics",
  chapter: "Motion",
  topic: "Acceleration",
  keywords: [
    "acceleration",
    "retardation",
    "deceleration",
    "change in velocity",
    "rate of change of velocity",
    "acceleration formula",
    "uniform acceleration"
  ],
  explanation: `
WHAT IS ACCELERATION?

Acceleration is the rate of change of velocity with time.

It describes how quickly the velocity of an object changes.

FORMULA:

Acceleration = Change in velocity / Time taken

a = (v - u) / t

Where:

a = acceleration
v = final velocity
u = initial velocity
t = time taken

SI unit: metre per second squared (m/s²).

TYPES OF ACCELERATION:

1. Positive acceleration: Acceleration in the chosen positive direction.

2. Negative acceleration: Acceleration in the chosen negative direction.

3. Uniform acceleration: Velocity changes by equal amounts in equal intervals of time.

4. Non-uniform acceleration: Velocity changes by unequal amounts in equal intervals of time.

RETARDATION:

Retardation, often called deceleration, refers to acceleration opposite to the direction of motion when the object is slowing down.

An important point: Negative acceleration does not always mean an object is slowing down. The direction of velocity must also be considered.

WORKED EXAMPLE:

A car increases its velocity from 10 m/s to 20 m/s in 5 seconds.

Given:

u = 10 m/s
v = 20 m/s
t = 5 s

a = (v - u) / t

a = (20 - 10) / 5

a = 2 m/s².

The acceleration of the car is 2 m/s².
  `,
  examples: [
    "A car increasing its velocity from 0 to 20 m/s in 10 seconds has an acceleration of 2 m/s².",
    "A moving bicycle slowing down due to braking experiences acceleration opposite to its direction of motion.",
    "An object moving with constant velocity has zero acceleration."
  ]
},
  

  {
    id: "cells",
    subject: "Biology",
    chapter: "The Fundamental Unit of Life",
    topic: "Cell Structure",
    keywords: [
      "cell", "biology", "nucleus",
      "cytoplasm", "cell membrane", "ribosome"
    ],
    explanation: `
The cell is the basic structural and functional unit of life.

Important cell components:

1. Cell membrane: Controls movement of substances into and out of the cell.
2. Cytoplasm: Contains cell components and is the site of many reactions.
3. Nucleus: Contains genetic material and helps control cell activities.
4. Ribosomes: Help synthesize proteins.
    `,
    examples: [
      "Plant cells generally have a cell wall.",
      "Ribosomes are found in both prokaryotic and eukaryotic cells."
    ]
  },

  {
    id: "quadratic-equations",
    subject: "Mathematics",
    chapter: "Algebra",
    topic: "Quadratic Equations",
    keywords: [
      "quadratic", "equation", "algebra",
      "roots", "polynomial", "x squared"
    ],
    explanation: `
A quadratic equation is an equation of the form:

ax² + bx + c = 0

where a, b and c are constants and a is not zero.

The quadratic formula is:

x = (-b ± √(b² - 4ac)) / 2a

The discriminant is:

D = b² - 4ac

It helps determine the nature of the roots.
    `,
    examples: [
      "x² - 5x + 6 = 0 has roots 2 and 3.",
      "The coefficient of x² must be non-zero."
    ]
  }
];
