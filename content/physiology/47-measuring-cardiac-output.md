---
number: 47
title: Measuring cardiac output
slug: measuring-cardiac-output
part: 10
summary: No method measures cardiac output directly in a patient. Each estimates it from something else: oxygen uptake, the dilution of an indicator, the shape of the pressure wave or the velocity of blood. Every method has conditions under which it is wrong, and the patient on CTCCU often meets several of them.
---
::: objectives
By the end of this chapter you should be able to apply the Fick principle, explain thermodilution and pulse contour methods and their errors after cardiac surgery, and measure stroke volume with TOE.
:::

## The case

On day one after mitral valve surgery, the monitor’s pulse contour output says 3.2 L/min/m². The lactate is 6 mmol/L, the feet are cold and the urine has stopped. Thermodilution gives 1.9 L/min/m². Which number is lying?

## The Fick principle

The uptake of a substance by an organ equals the blood flow multiplied by the arteriovenous concentration difference. For oxygen and the whole body:

```latex
CO = \frac{VO_2}{C_aO_2 - C_vO_2}
```

With VO₂ of 250 mL/min and an arteriovenous difference of 50 mL/L, CO is 5 L/min. The direct Fick method needs measured oxygen consumption and true mixed venous blood; it is the reference standard but impractical. Indirect versions use CO₂ elimination.

## Indicator dilution and thermodilution

A known amount of indicator is injected upstream and its concentration measured downstream over time. The Stewart-Hamilton equation gives flow as the dose divided by the area under the concentration-time curve. For thermodilution, the indicator is cold saline injected into the right atrium; a thermistor in the pulmonary artery records the temperature change. A larger area under the curve means lower flow.

Sources of error:

- **Tricuspid regurgitation:** indicator recirculates, typically underestimating output.
- **Intracardiac shunts:** a left-to-right shunt recirculates indicator early, and a right-to-left shunt carries some past the thermistor, so the curve and the output are both distorted.
- **Wrong injectate volume or temperature**, slow injection, or injection during different phases of ventilation.
- **Rapid temperature changes** after bypass, and concurrent infusions.

Continuous thermodilution uses a heating filament on the catheter and averages over minutes, so it lags behind sudden changes.

**Transpulmonary thermodilution** (PiCCO) injects into a central vein and measures in a femoral artery. It also derives global end-diastolic volume and extravascular lung water from the transit times. It calibrates a pulse contour algorithm.

## Pulse contour analysis

These methods estimate stroke volume from the arterial pressure waveform, using assumptions about the compliance and resistance of the arterial tree. Calibrated systems use thermodilution or lithium dilution to anchor the estimate; uncalibrated systems rely on population data. They track trends well when vascular properties are stable.

They fail when the arterial tree changes: after bypass, with vasopressors and vasodilators, in vasoplegia, with damped or resonant lines, arrhythmias, aortic regurgitation, an IABP or VA ECMO. That answers the case: pulse contour output is unreliable here; the lactate, the clinical signs and thermodilution all point to genuinely low output.

## Doppler methods

Stroke volume equals the velocity-time integral (VTI) of flow multiplied by the cross-sectional area of the vessel or valve:

```latex
SV = VTI_{LVOT} \times \pi \left( \frac{D_{LVOT}}{2} \right)^2
```

The LVOT VTI on TOE (deep transgastric or transgastric long-axis view) or TTE (apical five-chamber) is quick and repeatable. Errors arise from angle of insonation over about 20 degrees and from the diameter, which is squared. Trend the VTI alone when the diameter is uncertain: a normal VTI is about 18 to 22 cm. Oesophageal Doppler measures descending aortic flow and estimates total output by assuming a fixed fraction goes to the lower body.

## Choosing a method

| Method | Strength | Main weakness |
| --- | --- | --- |
| Thermodilution (PAC) | Established; adds PA pressures and SvO₂ | Invasive; TR and shunts |
| Transpulmonary thermodilution | Volumetric indices; calibrates pulse contour | Femoral arterial line; needs recalibration |
| Pulse contour | Beat-to-beat trends | Unreliable with changing vascular tone |
| Echo VTI | Direct, repeatable, available | Operator-dependent; intermittent |

In every case, check the number against the patient: lactate, SvO₂, urine output, skin perfusion and mental state.

## Key points
- Fick: CO equals VO₂ divided by the arteriovenous oxygen content difference.
- Thermodilution uses the Stewart-Hamilton equation; TR and shunts cause errors.
- Pulse contour methods fail when vascular properties change, common after bypass.
- Doppler SV is VTI times area; the diameter error is squared.
- Always cross-check output numbers against clinical markers of perfusion.

## Viva questions

::: qa
Q: State the Fick principle and apply it to cardiac output.
A: **Fick.** The amount of a substance taken up by an organ per unit time equals the blood flow times the arteriovenous concentration difference. For oxygen: CO = VO₂ / (CaO₂ − CvO₂). With VO₂ 250 mL/min and contents of 200 and 150 mL/L, CO = 5 L/min. Needs measured VO₂ (often estimated, a major source of error) and a true mixed venous sample.

Q: Describe thermodilution and its sources of error.
A: **Thermodilution.** Cold injectate into the right atrium; a thermistor in the pulmonary artery records the temperature-time curve; the Stewart-Hamilton equation gives output from the area under the curve. Errors: wrong injectate volume or temperature, slow injection, intracardiac shunts, tricuspid regurgitation, arrhythmias, respiratory variation (average three readings across the cycle), concurrent infusions, very low output and thermistor position. Continuous methods use a heating filament and respond slowly.

Q: Why can pulse contour analysis be unreliable after cardiac surgery?
A: **Pulse contour after surgery.** It assumes a stable relationship between pressure and flow (aortic compliance and impedance). After bypass, vasoplegia and vasoconstrictors change vascular tone rapidly; radial pressure underestimates central pressure; arrhythmias, IABP, AR and damping distort the waveform. Uncalibrated devices are particularly unreliable; recalibrate after major haemodynamic changes.

Q: How would you measure stroke volume with TOE?
A: **TOE stroke volume.** Measure the LVOT diameter in the mid-oesophageal long-axis view in mid-systole and calculate the area (πr²). Measure the LVOT VTI with pulsed Doppler in the deep transgastric or transgastric long-axis view, aligned with flow. SV = area × VTI; CO = SV × HR. The squared diameter makes radius errors critical, so tracking VTI alone is often more useful for trends.
:::

## References

- Salter B, et al. Monitoring of the heart and vascular system. In: *Kaplan’s Cardiac Anesthesia*, 8th ed. Chapter 9.
- Swan HJ, Ganz W, Forrester J, et al. Catheterization of the heart in man with use of a flow-directed balloon-tipped catheter. *N Engl J Med* 1970;283:447–451.
- Sidebotham D, et al., eds. Practical Perioperative Transoesophageal Echocardiography, 3rd ed. Oxford University Press; 2018. Chapter 3, Quantitative Doppler echocardiography.
- Cardiac Output podcast. Cardiac Output Monitoring: Believe the Patient (2 October 2026).
