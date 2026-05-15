# Project 17: Environmental Data Tracker

**Goal:** Develop an agent that retrieves and visualizes climate data from multiple sources, with memory management for long-term tracking.

## Overview
- **Pain Points:** Raw API data is difficult to interpret without immediate visualization and contextual summarization.
- **Value & ROI:** Showcases "Tool Use" where an agent decides to call an API, then calls a plotting library, then summarizes the result.
- **Tech Stack:** Python, LangGraph, Requests (Open-Meteo API), Matplotlib.

---

## Implementation Plan
> **Note to Agent:** Execute these tasks sequentially. Each subtask is designed to take < 5 minutes.

### Phase 1: Setup & API Tool
- [ ] **Task 1.1: Environment Setup**
  - Subtask: Create `requirements.txt` (`requests`, `matplotlib`, `langchain`, `langgraph`).
  - Subtask: Scaffold `tools.py`, `graph.py`, `main.py`.
- [ ] **Task 1.2: Weather API Tool**
  - Subtask: In `tools.py`, write a function `get_historical_weather(lat, lon, start, end)` using the free Open-Meteo API.

### Phase 2: Visualization Tool
- [ ] **Task 2.1: Plotting Function**
  - Subtask: In `tools.py`, write a function `plot_data(dates, temperatures)` using Matplotlib that saves a PNG to disk.

### Phase 3: Agent Orchestration
- [ ] **Task 3.1: Data Agent**
  - Subtask: In `graph.py`, define an agent with access to both tools. Prompt it to: 1. Fetch data, 2. Plot it, 3. Summarize the trend.

### Phase 4: CLI Interface
- [ ] **Task 4.1: Runner Script**
  - Subtask: In `main.py`, accept a city name (mock geo-coordinates lookup) and pass it to the graph.

### Phase 5: Verification
- [ ] **Task 5.1: End-to-End Test**
  - Subtask: Run `python main.py --city "London"`.
  - Subtask: Verify that a PNG chart is saved and a text summary is printed.