---
number: 49
title: Quantitative echocardiography
slug: quantitative-echocardiography
part: 10
summary: Quantitative echo turns images into haemodynamics. A few principles, conservation of mass, conservation of energy and the geometry of converging flow, underlie almost every calculation on the machine.
---
::: objectives
By the end of this chapter you should be able to derive and use the simplified Bernoulli equation, estimate pulmonary pressures, apply the continuity and PISA methods, and explain discrepancies between Doppler and catheter gradients.
:::

## The case

A patient for mitral repair has an MR jet that hugs the left atrial wall. The colour jet area looks moderate. The PISA radius is 1.0 cm at an aliasing velocity of 40 cm/s, and the peak MR velocity is 5 m/s. How severe is the regurgitation?

## Conservation of energy: the Bernoulli equation

When blood accelerates through a narrowing, pressure energy converts to kinetic energy. Ignoring viscous losses and flow acceleration, and assuming the upstream velocity is small:

```latex
\Delta P = 4 v^2
```

with ΔP in mmHg and v in m/s. If the upstream velocity exceeds about 1.5 m/s (as in an LVOT obstruction in series with AS), use the expanded form, 4(v₂² − v₁²).

Uses include valve gradients and pressure estimation from regurgitant jets:

| Estimate | Calculation |
| --- | --- |
| RV systolic pressure | 4 × (TR peak velocity)² + RA pressure |
| PA end-diastolic pressure | 4 × (PR end-diastolic velocity)² + RA pressure |
| LA pressure | Systolic BP − 4 × (MR peak velocity)² |
| LVEDP | Diastolic BP − 4 × (AR end-diastolic velocity)² |

The gradient on Doppler is the instantaneous peak. The catheter laboratory’s peak-to-peak gradient is smaller, because LV and aortic peaks occur at different times. Pressure recovery downstream of a stenosis in a small aorta can make Doppler overestimate the true net gradient.

## Conservation of mass: the continuity equation

Flow entering a closed system equals flow leaving it. Volume per beat through one site equals volume through another:

```latex
A_1 \times VTI_1 = A_2 \times VTI_2
```

This gives aortic valve area (Chapter 22), mitral valve area, stroke volume, and regurgitant volume as the difference between flow through the regurgitant valve and through a competent one.

## Proximal isovelocity surface area (PISA)

Blood converging towards a small orifice speeds up in concentric hemispherical shells. Where the shell’s velocity equals the colour Nyquist (aliasing) velocity, colour Doppler shows a sharp colour change. Flow through that shell equals flow through the orifice:

```latex
EROA = \frac{2 \pi r^2 \times V_{alias}}{V_{peak}}
```

In the case: 2 × 3.14 × 1.0² × 40 ÷ 500 = 0.50 cm². An EROA over 0.40 cm² is severe primary MR. The eccentric wall-hugging jet looks smaller than it is (the Coanda effect), so its colour area underestimates severity, which is exactly why quantitative methods matter. PISA assumes a hemisphere; a flat or crowded convergence zone needs angle correction, and multiple or non-circular orifices make it less accurate.

## Pressure half-time

In mitral stenosis, the time taken for the peak transmitral gradient to halve lengthens as the orifice narrows; mitral valve area is about 220 divided by the pressure half-time in milliseconds (Chapter 25). In aortic regurgitation, a short pressure half-time indicates rapid equalisation of aortic and LV diastolic pressures, so more severe regurgitation (Chapter 23).

## Volumes and function

Biplane Simpson’s method sums discs through the LV in two orthogonal planes. 3D volumes avoid geometric assumptions and are more accurate when image quality allows. Speckle tracking measures myocardial deformation (strain) by following acoustic speckles frame by frame (Chapter 17).

## Beyond the heart: lung and venous ultrasound

The same physics applies to critical care ultrasound outside the heart, with one twist: ultrasound does not pass through air, so most of the lung image is artefact, and the pattern of artefacts tells you how much air and water the lung contains.

| Sign | What it is | What it means |
| --- | --- | --- |
| Lung sliding | Shimmering movement of the pleural line with breathing | Visceral and parietal pleura in contact; excludes pneumothorax at that point |
| A-lines | Horizontal repeats of the pleural line at equal intervals | Reverberation from a highly reflective, air-filled surface: normal aerated lung, or pneumothorax if sliding is absent |
| B-lines | Vertical bright lines from the pleura to the bottom of the screen, moving with sliding and erasing A-lines | Thickened, water-filled interlobular septa; three or more in one space between ribs indicates interstitial syndrome (pulmonary oedema, ARDS, fibrosis) |
| Lung point | The place where sliding meets no sliding | Specific for pneumothorax, and marks its edge |
| Tissue-like pattern | Lung that looks like liver, with branching bright air bronchograms | Consolidation or collapse; dynamic air bronchograms favour pneumonia over collapse |
| Anechoic space above the diaphragm | Fluid between the pleural layers, with the spine visible through it | Pleural effusion |

In a structured approach for acute respiratory failure (the BLUE protocol), combinations of these signs gave the correct diagnosis in about 90% of patients. After cardiac surgery, the common findings are left lower lobe collapse, effusions and interstitial oedema. Diaphragm ultrasound helps when weaning is slow: reduced or paradoxical movement of one hemidiaphragm suggests phrenic nerve injury, which can follow topical cooling or internal mammary harvesting.

**Venous congestion.** Right atrial pressure transmitted backwards changes the Doppler pattern in the veins of the abdominal organs. The venous excess ultrasound (VExUS) grade combines IVC size with three Doppler signals: hepatic vein flow (systolic flow falls below diastolic, then reverses), portal vein pulsatility (normally almost continuous flow; pulsatility of 50% or more is severe) and intrarenal venous flow (continuous, then interrupted, then diastolic only). In its development cohort after cardiac surgery, severe congestion was associated with later acute kidney injury. The physiology links to Chapter 51: organ perfusion pressure is arterial minus venous pressure, and a congested kidney can fail at a normal MAP.

**Fluid responsiveness.** IVC diameter and its respiratory variation are unreliable in ventilated patients and after cardiac surgery. A change in LV outflow tract VTI of more than about 10 to 15% with passive leg raising or a small fluid challenge is a better guide (Chapter 36).

## Key points
- Bernoulli: ΔP = 4v²; use the expanded form when upstream velocity exceeds 1.5 m/s.
- Regurgitant jet velocities estimate chamber pressures.
- Continuity: area × VTI is conserved; it gives valve areas and stroke volumes.
- PISA EROA = 2πr² × V\_alias ÷ V\_peak; severe primary MR is 0.40 cm² or more.
- Eccentric jets look smaller than they are; quantify them.

## Viva questions

::: qa
Q: Derive the simplified Bernoulli equation and state its assumptions.
A: **Simplified Bernoulli.** The full equation includes convective acceleration, flow acceleration and viscous friction. Ignoring flow acceleration and viscosity (valid for flow through a short orifice at peak velocity) and the proximal velocity (when much smaller than the jet velocity), and expressing density for blood with pressure in mmHg, gives ΔP = 4v² (v in m/s). It fails with long tubular stenoses, high proximal velocities (use 4(v₂² − v₁²)) and very low velocities.

Q: How would you estimate pulmonary artery systolic pressure on echo?
A: **PA systolic pressure.** Measure peak TR velocity with continuous-wave Doppler; RV systolic pressure = 4v² + RA pressure (from CVP or IVC assessment). In the absence of pulmonary stenosis or RVOT obstruction, this equals PA systolic pressure. Underestimates with poor alignment or severe free TR.

Q: Explain the PISA method and its limitations.
A: **PISA.** Flow converges towards a regurgitant orifice in hemispherical shells of equal velocity. Set the aliasing velocity (Nyquist, lowered by shifting the baseline) and measure the radius r of the shell. Flow rate = 2πr² × aliasing velocity; EROA = flow rate / peak regurgitant velocity; regurgitant volume = EROA × VTI. Limitations: non-hemispherical shells (elliptical orifices in functional MR, constraining walls), multiple jets, variation of orifice size through systole, and small errors in r being squared.

Q: Why might a Doppler gradient exceed the catheter gradient?
A: **Doppler gradient higher than catheter.** Doppler measures peak instantaneous gradient while catheter labs often report peak-to-peak (which occur at different times). Pressure recovery downstream of a stenosis in a small aorta (or bileaflet mechanical valves, where the central orifice jet gives high local velocities) means the catheter downstream records a higher pressure than at the vena contracta. High flow states also raise velocity.
:::

## References

- Sidebotham D, et al., eds. Practical Perioperative Transoesophageal Echocardiography, 3rd ed. Oxford University Press; 2018. Chapter 3, Quantitative Doppler echocardiography.
- Zoghbi WA, Adams D, Bonow RO, et al. Recommendations for noninvasive evaluation of native valvular regurgitation. *J Am Soc Echocardiogr* 2017;30:303–371.
- Toronto General Hospital Perioperative TEE Protocols, version 4, 2019 (CC BY-SA 4.0). Cards 24, 26, 28 and 30.
- Shillcutt SK, et al. Transesophageal echocardiography: advanced echocardiography concepts. In: *Kaplan’s Cardiac Anesthesia*, 8th ed. Chapter 11.
- Kalagara H, Kolli S, Hogg RM, et al. Critical care ultrasound. In: *Kaplan’s Cardiac Anesthesia*, 8th ed. Chapter 32.
- Lichtenstein DA, Mezière GA. Relevance of lung ultrasound in the diagnosis of acute respiratory failure: the BLUE protocol. *Chest* 2008;134:117–125.
- Volpicelli G, Elbarbary M, Blaivas M, et al. International evidence-based recommendations for point-of-care lung ultrasound. *Intensive Care Med* 2012;38:577–591.
- Beaubien-Souligny W, Rola P, Haycock K, et al. Quantifying systemic congestion with point-of-care ultrasound: development of the venous excess ultrasound grading system. *Ultrasound J* 2020;12:16.
