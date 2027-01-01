---
number: 48
title: The physics of ultrasound and Doppler
slug: the-physics-of-ultrasound-and-doppler
part: 10
summary: Echocardiography is applied physics. Every artefact you misread and every velocity you underestimate has a physical explanation, and knowing it turns guesswork into deliberate adjustment of the machine.
---
::: objectives
By the end of this chapter you should be able to apply the Doppler equation, explain the determinants of resolution, recognise and correct aliasing, and identify common artefacts that mimic pathology.
:::

## The case

The CW Doppler peak velocity across an aortic valve is 3.6 m/s from the transgastric view. A colleague repeats it from the deep transgastric view and gets 4.3 m/s. Neither of you changed any setting. Which is right?

## Sound in tissue

Ultrasound for cardiac imaging uses frequencies of about 2 to 7 MHz. The speed of sound in soft tissue is about 1540 m/s, and wavelength equals speed divided by frequency. Higher frequencies have shorter wavelengths and better resolution but are absorbed faster, so penetration falls. TOE can use higher frequencies than TTE because the probe sits close to the heart.

At boundaries between tissues of different acoustic impedance, part of the beam reflects. Large impedance differences, such as tissue to air or tissue to calcium or metal, reflect almost everything, producing bright echoes and acoustic shadows beyond them.

## Resolution

- **Axial resolution** (along the beam) depends on the spatial pulse length; shorter pulses and higher frequencies improve it.
- **Lateral resolution** (across the beam) depends on beam width; it is best at the focal zone.
- **Temporal resolution** depends on frame rate, which falls with greater depth, wider sector and more scan lines. Narrow the sector and reduce depth to raise it, which matters for strain, fast-moving valves and 3D imaging.

## Common artefacts

| Artefact | Mechanism | Example |
| --- | --- | --- |
| Reverberation | Repeated reflections between two strong reflectors | Linear echoes in the ascending aorta mimicking a dissection flap |
| Mirror image | Strong reflector acting as a mirror | Duplicate descending aorta |
| Acoustic shadowing | Strong reflector blocks the beam | Calcified or prosthetic valve hiding regurgitation behind it |
| Side lobe and beam width | Off-axis energy displayed on the main beam | Apparent structures within the LA or aorta |
| Refraction | Beam bends at boundaries | Duplicated structures side by side |

## The Doppler equation

Moving red cells shift the frequency of reflected sound:

```latex
\Delta f = \frac{2 f_0 v \cos\theta}{c}
```

where f₀ is the transmitted frequency, v the blood velocity, θ the angle between beam and flow and c the speed of sound.

The cosine term means velocity is underestimated whenever the beam is not parallel to flow. At 20 degrees the error is about 6%; at 30 degrees about 13%; at 60 degrees about 50%. Because the Bernoulli gradient depends on velocity squared, a 13% velocity error becomes about a 25% gradient error. That answers the case: the higher velocity from the better-aligned deep transgastric view is closer to the truth. Always record the highest velocity from multiple windows.

## Pulsed and continuous wave

| Mode | Strength | Limitation |
| --- | --- | --- |
| Pulsed wave (PW) | Samples a specific depth (range resolution) | Aliasing above the Nyquist limit, half the pulse repetition frequency |
| Continuous wave (CW) | Measures very high velocities without aliasing | No range resolution: records the highest velocity anywhere along the beam |
| Colour flow | Maps mean velocity and direction over an area | Aliasing; gain and Nyquist settings change jet size |
| Tissue Doppler | Low-velocity, high-amplitude signals from myocardium | Angle-dependent |

The Nyquist limit falls as depth increases, because pulses must travel further and repeat less often. Lowering the baseline, choosing a shallower sample or switching to CW avoids aliasing.

## Key points
- Higher frequency gives better resolution but less penetration.
- Frame rate falls with depth and sector width; narrow both to raise it.
- Doppler underestimates velocity when the beam is not aligned with flow; the gradient error is larger still.
- PW Doppler aliases above the Nyquist limit; CW does not but cannot localise.
- Reverberation in the ascending aorta is a classic mimic of dissection.

## Viva questions

::: qa
Q: Write the Doppler equation and explain the importance of the angle term.
A: **Doppler equation.** Frequency shift = 2 × transmitted frequency × velocity × cosθ / speed of sound in tissue (about 1540 m/s). Velocity is underestimated by cosθ: about 6% at 20 degrees, 13% at 30 degrees and 50% at 60 degrees. Because pressure gradients depend on velocity squared, errors are amplified, so the beam must be aligned within about 20 degrees of flow.

Q: What determines axial, lateral and temporal resolution?
A: **Resolution.** Axial: half the spatial pulse length, improved by higher frequency and shorter pulses. Lateral: beam width, best at the focal zone, improved by higher frequency, focusing and larger aperture. Temporal: frame rate, improved by shallower depth, narrower sector and fewer focal zones.

Q: What is aliasing and how can it be overcome?
A: **Aliasing.** When the Doppler shift exceeds the Nyquist limit (half the pulse repetition frequency), pulsed Doppler cannot represent velocity correctly and the signal wraps around the baseline. Overcome by using continuous-wave Doppler, moving the baseline, increasing PRF (shallower depth, high-PRF mode), lowering the transmitted frequency, or using a view with the target closer to the probe.

Q: Describe three artefacts that can mimic pathology on TOE.
A: **Artefacts.** Reverberation (repeated parallel lines from strong reflectors, such as an aortic intimal flap mimic in the ascending aorta from the right PA wall); mirror image (a duplicate structure beyond a strong reflector, such as a ‘double’ descending aorta); side-lobe and beam-width artefacts (echoes from catheters or calcium appearing in the wrong place, mimicking thrombus or vegetation); acoustic shadowing behind prosthetic valves hiding regurgitation.
:::

## References

- Sidebotham D, et al., eds. Practical Perioperative Transoesophageal Echocardiography, 3rd ed. Oxford University Press; 2018. Chapters 1 and 2.
- Maus T, et al. Basic intraoperative transesophageal echocardiography. In: *Kaplan’s Cardiac Anesthesia*, 8th ed. Chapter 10.
