---
title: Methane Segmentation on FPGA
description: Bachelor's thesis on running methane segmentation on board a satellite. INT8 U-Nets on a ZCU104 FPGA keep FP32 accuracy and run at 110–275 tiles per second.
tags:
    - computer-vision
    - machine-learning
    - fpga
    - quantization
    - remote-sensing
type: university
startedAt: 2026-06-01
featured: false

cover: ../../assets/projects/methane-segmentation-fpga/cover.webp

role: Researcher
shortRoleDescription: Researching whether methane segmentation can run on board a satellite, on an FPGA.
contribution: Trained a family of compact U-Nets on MARS-EMIT, quantized them with post-training quantization and quantization-aware training in Vitis AI, compiled them for the ZCU104 DPU, and analysed accuracy, throughput, power and energy per tile from board measurements.
---

This ongoing bachelor's thesis tests whether methane plumes can be segmented on board a satellite, so that less data has to be sent to the ground. The models are U-Nets trained on the MARS-EMIT hyperspectral dataset (9,771 scenes), from 776k down to 11k parameters, with standard and depthwise-separable convolutions. They are quantized to INT8 with Post-Training Quantization (PTQ) and Quantization-Aware Training (QAT) in Vitis AI and compiled for the DPU of a ZCU104 FPGA, with hardware support from Zaitra.

INT8 models keep FP32 accuracy down to 37k parameters, and QAT gives about the same accuracy as PTQ. The default Vitis AI PTQ did lose accuracy on the smaller models, for example from 0.585 to 0.455 F1. The cause was not INT8 rounding: the quantizer's cross-layer equalization replaces every ReLU6 with ReLU, and the same swap in FP32, without any quantization, causes most of the drop. With that step turned off, the same model reaches 0.594 F1.

On the board, every model compiles to a single DPU subgraph, and its F1 on all 3,339 test tiles equals the simulator's to four decimals, so simulated results hold on the hardware. One DPU core runs 110–275 tiles per second (3.9–9.4 ms per tile) at 1–6 W above idle, using about 45 MB of memory. Speed does not follow compute: the largest model does 15× the operations of a small one but is only 2.5× slower, and depthwise layers bring no speed-up on this DPU. Energy per tile does follow compute, so the 37k-parameter depthwise model reaches nearly the accuracy of its dense counterpart at about half the energy per tile. QAT costs nothing at run time.

A first test on three raw EMIT granules (38 tiles) also ran inference directly on the raw sensor grid instead of the orthorectified image. The masks agree closely with ground processing, and georeferencing only the output mask is about 4× faster.
