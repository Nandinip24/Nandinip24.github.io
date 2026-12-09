# 🎬 Netflix Data Analytics & Interactive Dashboard Suite

![Netflix Analytics Banner](netflixlogo.0.0.1466448626.webp)

An end-to-end data analytics, engineering, and visual dashboard suite built on the complete dataset of **8,807 Netflix Movies and TV Shows**.

This project provides a full analytics pipeline: from raw data extraction & normalization into a star-schema model, to interactive visualization via a high-performance **Netflix Dark Web Application** and a **Power BI Dashboard**.

---

## 🌟 Key Features & Components

### 1. 🌐 Interactive Netflix Dark Web Application
- **Netflix Red Theme & Obsidian Dark UX**: Custom-styled UI with frosted glass cards, neon glow accents, and responsive layout.
- **KPI Performance Cards**: Real-time stats for Total Titles (**8,807**), Movies (**6,131**), TV Series (**2,676**), Top Genre, Top Country, and Content Span (1925 - 2021).
- **Interactive Chart.js Visualizations**:
  - Content Type Distribution (Doughnut Chart)
  - Top 10 Genres Breakdown (Horizontal Bar Chart)
  - Content Added Over Time Timeline (Line/Area Chart)
  - Content Ratings Distribution (Bar Chart)
  - Top 10 Producing Countries (Vertical Bar Chart)
- **Real-Time Search & Multi-Filter Engine**: Live instant search across title, cast, and director; filter by Type, Genre, Rating, Country, and Sort by release year or title.
- **Movie Details Modal**: Click any card to reveal full synopsis, cast list, director, duration badge, ratings, and genre tags.
- **One-Click CSV Export**: Download filtered dataset directly into CSV format.

### 2. ⚙️ Automated Data Engineering Pipeline (`scripts/process_data.py`)
- Standardized Python script that ingests `netflix_titles.csv`, handles missing fields, extracts numeric durations, parses dates, and decomposes multi-value columns (genres, cast, country, directors) into normalized **Star-Schema Dimensional Tables**:
  - `fact_netflix_titles.csv`: Main titles fact table (8,807 rows).
  - `dim_genre.csv`: Genre mapping dimension (19,323 rows).
  - `dim_cast.csv`: Actor mapping dimension (64,126 rows).
  - `dim_country.csv`: Country mapping dimension (10,012 rows).
  - `dim_director.csv`: Director mapping dimension (6,978 rows).
  - `netflix_data.json`: Structured JSON data feed for the web dashboard.

### 3. 📊 Power BI Integration (`Netflix Dashboard.pbix`)
- Accompanied by [`POWERBI_GUIDE.md`](POWERBI_GUIDE.md) explaining table relationships, 1-to-many cross-filtering, DAX measures, and visual configuration.

### 4. 📓 Exploratory Data Analysis Notebook (`index.ipynb`)
- Formatted Jupyter Notebook for exploratory statistics, genre breakdowns, and distribution analysis.

---

## 📊 Key Insights Summary

| Metric | Insight Value |
| :--- | :--- |
| **Total Catalog Titles** | **8,807** |
| **Movie Titles** | **6,131** (69.6% of library) |
| **TV Series Titles** | **2,676** (30.4% of library) |
| **Top Content Genre** | **Dramas** (2,427 titles) & **Comedies** (1,674 titles) |
| **Top Producing Country** | **United States** (3,689 titles) & **India** (1,046 titles) |
| **Dominant Content Rating**| **TV-MA** (Mature Audiences) followed by **TV-14** |
| **Release Year Range** | **1925 - 2021** (Peak additions between 2017–2020) |

---

## 📁 Repository Structure

```
Netflix_Dashboard/
├── index.html                     # Main Web Dashboard Interface
├── styles.css                     # Netflix Dark Theme CSS Design System
├── app.js                         # Dynamic Frontend Engine & Chart.js Controllers
├── netflix_titles.csv             # Full Source Dataset (8,807 rows)
├── netflix_data.json             # Processed JSON feed for Web App
├── fact_netflix_titles.csv        # Fact Table (Titles metadata)
├── dim_genre.csv                  # Genre Dimensional Table
├── dim_cast.csv                   # Cast Dimensional Table
├── dim_country.csv                # Country Dimensional Table
├── dim_director.csv               # Director Dimensional Table
├── index.ipynb                    # Jupyter Notebook for EDA
├── Netflix Dashboard.pbix         # Power BI Dashboard File
├── POWERBI_GUIDE.md               # Star-Schema DAX & Power BI setup guide
├── requirements.txt               # Dependencies list
├── scripts/
│   └── process_data.py            # Automated Data Processing & ETL Pipeline
└── README.md                      # Comprehensive Project Documentation
```

---

## 🚀 How to Run the Project

### Option A: Launch the Web Dashboard
Simply open `index.html` in any modern web browser or serve via a local server:

```bash
# Using Python built-in HTTP server
python -m http.server 8000
```
Then open `http://localhost:8000` in your browser.

### Option B: Re-run the Data Pipeline
To refresh or re-generate all dimensional CSV files and the JSON data payload:

```bash
python scripts/process_data.py
```

---

## 📜 Data Dictionary (`netflix_titles.csv`)

| Column Name | Description | Data Type |
| :--- | :--- | :--- |
| `show_id` | Unique ID for every title | String (e.g. s1, s2) |
| `type` | Identifier - Movie or TV Show | String |
| `title` | Name of the title | String |
| `director` | Director(s) of the content | String (Comma separated) |
| `cast` | Actors involved in the show/movie | String (Comma separated) |
| `country` | Country where content was produced | String (Comma separated) |
| `date_added` | Date added to Netflix platform | String (Date format) |
| `release_year` | Original release year of title | Integer |
| `rating` | TV / Movie maturity rating | String (e.g. TV-MA, PG-13) |
| `duration` | Duration in minutes or number of seasons | String |
| `listed_in` | Content genre categories | String (Comma separated) |
| `description` | Summary / Synopsis of content | Text |

---

## 🛠️ Built With
- **Frontend**: HTML5, CSS3, JavaScript ES6+, Chart.js, Remix Icons
- **Data Engineering**: Python (`csv`, `json`, `collections`, `re`), Pandas
- **Business Intelligence**: Power BI (`Netflix Dashboard.pbix`)
- **Documentation**: GitHub Flavored Markdown

---
*Created as a complete Netflix Analytics & Dashboard solution.*
