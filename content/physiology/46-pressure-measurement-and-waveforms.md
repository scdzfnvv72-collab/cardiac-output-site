---
number: 46
title: Pressure measurement and waveforms
slug: pressure-measurement-and-waveforms
part: 10
summary: Every invasive pressure on the monitor has passed through a column of fluid, a transducer and an amplifier. Each step can distort it. Knowing how lets you trust the right numbers and spot the wrong ones.
---
::: objectives
By the end of this chapter you should be able to describe an invasive pressure system, explain resonance and damping and perform a fast flush test, and recognise when PA wedge pressure fails to reflect LV filling.
:::

## The case

After transfer from theatre, the arterial line reads 160/40 mmHg with a sharp spike and ringing after the upstroke. The non-invasive cuff reads 125/55 mmHg. The mean pressures are similar. Which systolic value should you believe?

## The measuring system

A catheter, saline-filled tubing and a pressure transducer form a mechanical system. A strain gauge in the transducer converts pressure into an electrical signal through a Wheatstone bridge.

**Zeroing** opens the transducer to atmosphere and sets that reading as zero. **Levelling** places the transducer at the reference point, usually the phlebostatic axis (fourth intercostal space, mid-axillary line, approximating the right atrium). A transducer 10 cm too low adds about 7.4 mmHg to every reading; 10 cm too high subtracts it. This matters most for low pressures such as CVP and PAWP.

## Resonance and damping

The fluid column behaves like a spring and mass. It has a natural frequency at which it oscillates, and damping that resists those oscillations.

- The arterial waveform contains harmonics up to about 8 to 10 times the heart rate. The system’s natural frequency should be well above these, ideally over about 20 to 40 Hz depending on the heart rate.
- If the natural frequency falls close to the waveform’s harmonics, resonance amplifies them: systolic overshoot and ringing.
- The optimal damping coefficient is about 0.6 to 0.7, giving a fast, accurate response with minimal overshoot.

| Problem | Waveform | Effect on readings | Causes |
| --- | --- | --- | --- |
| Underdamped or resonant | Sharp spike, ringing, exaggerated dicrotic notch | Systolic overestimated, diastolic underestimated, mean preserved | Long or compliant tubing, many stopcocks, tachycardia, stiff arteries |
| Overdamped | Flattened, slurred upstroke, lost notch | Systolic underestimated, diastolic overestimated, mean preserved | Air bubbles, clots, kinks, soft tubing, low flush bag pressure |

::: figure 46-damping-distorts-systolic-and-diastolic-pressure-but-not-the.png
Damping distorts systolic and diastolic pressure, but not the mean
Schematic: the same beat through three measuring systems
:::

The dashed line marks the same mean pressure in all three traces: titrate to the mean when you doubt the damping.

The **fast flush test** assesses the system: a square wave followed by oscillations. One or two oscillations returning to baseline indicate adequate damping; many suggest underdamping; none suggests overdamping. The interval between oscillations gives the natural frequency.

In the case, the trace is underdamped. The systolic value is inflated, the mean is reliable and the cuff systolic is probably closer to the truth. Titrate to the mean, and fix the system (shorter tubing, fewer connections, remove air).

## Central venous pressure

CVP reflects right atrial pressure and so right-sided filling relative to RV compliance (Chapter 4). Read it at end-expiration, at the base of the c wave or the mean of the a wave, which best represents RV end-diastolic pressure. Its waveform is diagnostic (Chapter 2): large v waves with TR, cannon a waves with AV dissociation, a blunted y descent in tamponade.

## The pulmonary artery catheter

As the catheter advances, the waveform changes: RA, then RV (high systolic, low diastolic near zero), then PA (diastolic step-up with a dicrotic notch), then wedge (an atrial waveform). The wedge pressure estimates LA pressure, and LA pressure estimates LV end-diastolic pressure, provided that:

- The tip is in West zone 3 (Chapter 10).
- There is no mitral stenosis, significant MR (large v waves inflate the mean), pulmonary venous obstruction or high PEEP.
- LV compliance is normal, which is rarely true after cardiac surgery.

The catheter also gives mixed venous saturation and thermodilution cardiac output (Chapter 47). Routine use does not improve outcomes in general ICU patients, but it remains valuable in RV failure, pulmonary hypertension, transplantation and mechanical support.

## Key points
- Zero to atmosphere and level to the phlebostatic axis; 10 cm error equals about 7.4 mmHg.
- Underdamping overestimates systolic pressure; overdamping underestimates it; mean is preserved.
- The fast flush test checks damping and natural frequency.
- Read CVP and wedge at end-expiration.
- Wedge equals LVEDP only under specific conditions that often fail after cardiac surgery.

## Viva questions

::: qa
Q: Describe the components of an invasive pressure measuring system.
A: **Components.** Intravascular cannula; short, stiff, wide-bore non-compliant tubing filled with saline; a pressurised flush bag delivering about 3 mL/h; a three-way tap; a transducer (Wheatstone bridge strain gauge) zeroed to atmosphere and levelled at the phlebostatic axis; an amplifier, filter and display.

Q: Explain resonance and damping and how they distort the arterial waveform.
A: **Resonance and damping.** Every system has a natural frequency; if it is close to the frequencies in the arterial waveform (harmonics up to about 20 to 30 Hz), the system resonates, exaggerating systolic and underestimating diastolic pressure. Damping removes energy: underdamping gives overshoot and ringing; overdamping (air bubbles, clots, kinks, compliant tubing) flattens the trace, lowering systolic and raising diastolic pressure. Mean pressure is relatively unaffected. Optimal damping coefficient is about 0.64.

Q: How do you perform and interpret a fast flush test?
A: **Fast flush test.** Briefly pull the flush valve to produce a square wave, then release and watch the oscillations. Natural frequency is paper speed divided by the distance between successive peaks; the damping coefficient comes from the ratio of successive oscillation amplitudes. One or two oscillations before returning to baseline indicates adequate damping; many suggest underdamping; none suggests overdamping.

Q: When does PAWP fail to reflect LVEDP?
A: **PAWP versus LVEDP.** The catheter tip not in West zone 3 (high PEEP, hypovolaemia); mitral stenosis or a mitral prosthesis gradient (PAWP over-reads); large v waves from MR; high intrathoracic pressure; a stiff LV in which LVEDP rises sharply with atrial contraction (PAWP under-reads); aortic regurgitation closing the mitral valve early; pulmonary veno-occlusive disease; tachycardia.
:::

## References

- Salter B, Mittnacht AJC, Denault AY, Reich DL, Kaplan JA. Monitoring of the heart and vascular system. In: *Kaplan’s Cardiac Anesthesia*, 8th ed. Chapter 9.
- Gardner RM. Direct blood pressure measurement: dynamic response requirements. *Anesthesiology* 1981;54:227–236.
- Harvey S, Harrison DA, Singer M, et al. Assessment of the clinical effectiveness of pulmonary artery catheters in management of patients in intensive care (PAC-Man). *Lancet* 2005;366:472–477.
