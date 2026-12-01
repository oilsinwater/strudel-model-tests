# Project Analysis

## Directory Overview
This directory contains a dataset focusing on exoplanetary data. It serves as a repository for astronomical information regarding planets outside our solar system, suitable for data analysis, visualization, or educational purposes.

## Key Files
*   **`exoplanets.csv`**: The core data file. It is a Comma-Separated Values (CSV) file containing approximately 4500 entries of exoplanets.
    *   **Columns Include**:
        *   **Identification**: `Id`, `Planet Name`, `Planet Host`.
        *   **System Properties**: `Num Stars`, `Num Planets`.
        *   **Discovery**: `Discovery Method`, `Discovery Year`, `Discovery Facility`.
        *   **Orbital Data**: `Orbital Period Days`, `Orbit Semi-Major Axis`, `Eccentricity`.
        *   **Planetary Properties**: `Mass`, `Insolation Flux`, `Equilibrium Temperature`.
        *   **Stellar Properties**: `Spectral Type`, `Stellar Effective Temperature`, `Stellar Radius`, `Stellar Mass`, `Stellar Metallicity`.
        *   **Observation**: `Distance`, `Gaia Magnitude`.

## Usage
This dataset is structured for straightforward ingestion by data analysis tools (like Python's Pandas, R, or Excel). Users can utilize this data to:
1.  **Analyze Trends**: Investigate correlations between stellar mass and planetary radius, or the frequency of discovery methods over time.
2.  **Visualization**: Create scatter plots of orbital period vs. mass, or sky maps of exoplanet locations.
3.  **Machine Learning**: Train models to classify planets or predict properties based on stellar characteristics.
