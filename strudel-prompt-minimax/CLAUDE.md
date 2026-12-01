# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **data-only repository** containing an exoplanet dataset (`exoplanets.csv`) with 4,574 exoplanet records. The data is used by the Strudel ecosystem for prompts and evaluation.

## Data Schema

The CSV contains 23 columns:
- **Identification**: Id, Planet Name, Planet Host
- **Stellar Properties**: Num Stars, Num Planets, Spectral Type, Stellar Temperature/Radius/Mass, Metallicity, Surface Gravity
- **Orbital Properties**: Orbital Period Days, Orbit Semi-Major Axis, Eccentricity
- **Discovery Info**: Discovery Method, Year, Facility
- **Physical Measurements**: Mass, Insolation Flux, Equilibrium Temperature, Distance, Gaia Magnitude

## No Development Workflow

This repository contains only raw data. There are no build scripts, tests, or development commands.
