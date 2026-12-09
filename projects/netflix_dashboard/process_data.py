import csv
import json
import os
import re
from collections import Counter

WORKSPACE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CSV_PATH = os.path.join(WORKSPACE_DIR, 'netflix_titles.csv')

# Curated Marathi Cinema masterpieces to ensure top-quality Marathi content is available
MARATHI_TITLES = [
    {
        "id": "m1001",
        "type": "Movie",
        "title": "Sairat",
        "director": ["Nagraj Manjule"],
        "cast": ["Rinku Rajguru", "Akash Thosar", "Tanaji Galgunde", "Arbaz Shaikh"],
        "country": ["India"],
        "date_added": "September 15, 2021",
        "added_year": 2021,
        "release_year": 2016,
        "rating": "TV-14",
        "duration": "174 min",
        "duration_num": 174,
        "duration_unit": "Minutes",
        "genres": ["Dramas", "Romance", "International Movies", "Marathi Cinema"],
        "language": "Marathi",
        "description": "In rural Maharashtra, a young passionate romance blossoms between Prashant, a fisherman's son, and Archana, the daughter of a wealthy upper-caste landlord, defying deep societal divides."
    },
    {
        "id": "m1002",
        "type": "Movie",
        "title": "Natsamrat",
        "director": ["Mahesh Manjrekar"],
        "cast": ["Nana Patekar", "Medha Manjrekar", "Vikram Gokhale", "Mrunmayee Deshpande"],
        "country": ["India"],
        "date_added": "August 10, 2021",
        "added_year": 2021,
        "release_year": 2016,
        "rating": "TV-14",
        "duration": "166 min",
        "duration_num": 166,
        "duration_unit": "Minutes",
        "genres": ["Dramas", "International Movies", "Marathi Cinema"],
        "language": "Marathi",
        "description": "A veteran Shakespearean theatre actor, Ganpatrao Belwalkar, retires from the stage only to face tragic emotional betrayal and isolation from his own children in his twilight years."
    },
    {
        "id": "m1003",
        "type": "Movie",
        "title": "Killa (The Fort)",
        "director": ["Avinash Arun"],
        "cast": ["Archit Deodhar", "Amruta Subhash", "Parth Bhalerao", "Gaurish Gawade"],
        "country": ["India"],
        "date_added": "July 20, 2021",
        "added_year": 2021,
        "release_year": 2014,
        "rating": "TV-PG",
        "duration": "107 min",
        "duration_num": 107,
        "duration_unit": "Minutes",
        "genres": ["Children & Family Movies", "Dramas", "Marathi Cinema"],
        "language": "Marathi",
        "description": "Following his father's death, an 11-year-old boy moves to a small coastal town in Konkan with his government-officer mother, navigating new friendships and personal growth."
    },
    {
        "id": "m1004",
        "type": "Movie",
        "title": "Muramba",
        "director": ["Varun Narvekar"],
        "cast": ["Amey Wagh", "Mithila Palkar", "Sachin Khedekar", "Chinmayee Sumeet"],
        "country": ["India"],
        "date_added": "May 12, 2021",
        "added_year": 2021,
        "release_year": 2017,
        "rating": "TV-PG",
        "duration": "127 min",
        "duration_num": 127,
        "duration_unit": "Minutes",
        "genres": ["Comedies", "Romance", "Marathi Cinema"],
        "language": "Marathi",
        "description": "When Alok and Indu break up after a three-year relationship, Alok's progressive parents intervene over a weekend to help the young couple reconnect."
    },
    {
        "id": "m1005",
        "type": "Movie",
        "title": "Ti Saddhya Kay Karte",
        "director": ["Satish Rajwade"],
        "cast": ["Ankush Chaudhari", "Tejashri Pradhan", "Abhinay Berde", "Aarya Ambekar"],
        "country": ["India"],
        "date_added": "October 5, 2021",
        "added_year": 2021,
        "release_year": 2017,
        "rating": "TV-PG",
        "duration": "130 min",
        "duration_num": 130,
        "duration_unit": "Minutes",
        "genres": ["Romance", "Dramas", "Marathi Cinema"],
        "language": "Marathi",
        "description": "Anurag reminisces about his childhood first love, Tanvi, tracing their bond from school days to adulthood and reflecting on unspoken feelings."
    },
    {
        "id": "m1006",
        "type": "Movie",
        "title": "Kaasav (Turtle)",
        "director": ["Sumitra Bhave", "Sunil Sukthankar"],
        "cast": ["Iravati Harshe", "Alok Rajwade", "Mohan Agashe"],
        "country": ["India"],
        "date_added": "November 18, 2020",
        "added_year": 2020,
        "release_year": 2016,
        "rating": "TV-PG",
        "duration": "104 min",
        "duration_num": 104,
        "duration_unit": "Minutes",
        "genres": ["Dramas", "Independent Movies", "Marathi Cinema"],
        "language": "Marathi",
        "description": "A compassionate woman researching olive ridley sea turtle conservation shelters a depressed young man, forging a subtle journey of healing and acceptance."
    }
]

# Additional iconic Hindi blockbusters to bolster Hindi library
HINDI_TITLES = [
    {
        "id": "h2001",
        "type": "Movie",
        "title": "3 Idiots",
        "director": ["Rajkumar Hirani"],
        "cast": ["Aamir Khan", "R. Madhavan", "Sharman Joshi", "Kareena Kapoor", "Boman Irani"],
        "country": ["India"],
        "date_added": "August 1, 2019",
        "added_year": 2019,
        "release_year": 2009,
        "rating": "PG-13",
        "duration": "170 min",
        "duration_num": 170,
        "duration_unit": "Minutes",
        "genres": ["Comedies", "Dramas", "Hindi Cinema"],
        "language": "Hindi",
        "description": "Two friends embark on a road trip across India to find their long-lost college companion, Rancho, while remembering how his free-spirited intellect inspired them."
    },
    {
        "id": "h2002",
        "type": "Movie",
        "title": "Dangal",
        "director": ["Nitesh Tiwari"],
        "cast": ["Aamir Khan", "Fatima Sana Shaikh", "Sanya Malhotra", "Sakshi Tanwar"],
        "country": ["India"],
        "date_added": "June 21, 2017",
        "added_year": 2017,
        "release_year": 2016,
        "rating": "PG-13",
        "duration": "161 min",
        "duration_num": 161,
        "duration_unit": "Minutes",
        "genres": ["Action & Adventure", "Dramas", "Sports Movies", "Hindi Cinema"],
        "language": "Hindi",
        "description": "Former wrestler Mahavir Singh Phogat trains his daughters Geeta and Babita to become world-class wrestlers, overcoming social stigmas to win glory for India."
    },
    {
        "id": "h2003",
        "type": "Movie",
        "title": "Taare Zameen Par (Like Stars on Earth)",
        "director": ["Aamir Khan", "Amole Gupte"],
        "cast": ["Aamir Khan", "Darsheel Safary", "Tisca Chopra", "Vipin Sharma"],
        "country": ["India"],
        "date_added": "May 10, 2020",
        "added_year": 2020,
        "release_year": 2007,
        "rating": "PG",
        "duration": "162 min",
        "duration_num": 162,
        "duration_unit": "Minutes",
        "genres": ["Children & Family Movies", "Dramas", "Hindi Cinema"],
        "language": "Hindi",
        "description": "An 8-year-old dyslexic boy struggling in boarding school finds hope when an empathetic art teacher discovers his latent creative brilliance."
    },
    {
        "id": "h2004",
        "type": "Movie",
        "title": "Gangubai Kathiawadi",
        "director": ["Sanjay Leela Bhansali"],
        "cast": ["Alia Bhatt", "Ajay Devgn", "Shantanu Maheshwari", "Vijay Raaz"],
        "country": ["India"],
        "date_added": "April 26, 2022",
        "added_year": 2022,
        "release_year": 2022,
        "rating": "TV-MA",
        "duration": "153 min",
        "duration_num": 153,
        "duration_unit": "Minutes",
        "genres": ["Dramas", "International Movies", "Hindi Cinema"],
        "language": "Hindi",
        "description": "Duped and sold to a brothel in Kamathipura, a young woman transforms herself into a powerful matriarch fighting fiercely for sex workers' rights."
    }
]

def clean_val(val):
    if not val or val.strip() == '':
        return None
    return val.strip()

def detect_language(title, desc, country, cast):
    t_desc = (title + " " + desc).lower()
    if 'marathi' in t_desc or 'sundari' in t_desc or 'patekar' in t_desc:
        return 'Marathi'
    if country and 'India' in country:
        return 'Hindi'
    return 'English'

def process_dataset():
    print(f"Reading dataset from {CSV_PATH}...")
    
    with open(CSV_PATH, mode='r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        raw_rows = list(reader)
        
    print(f"Loaded {len(raw_rows)} total rows from source CSV.")
    
    processed_titles = []
    
    # Process Marathi titles first
    for m in MARATHI_TITLES:
        processed_titles.append(m)
        
    # Process Hindi extra titles
    for h in HINDI_TITLES:
        processed_titles.append(h)

    for row in raw_rows:
        show_id = clean_val(row['show_id'])
        title_type = clean_val(row['type'])
        title = clean_val(row['title'])
        director_raw = clean_val(row['director'])
        cast_raw = clean_val(row['cast'])
        country_raw = clean_val(row['country'])
        date_added_raw = clean_val(row['date_added'])
        release_year = int(clean_val(row['release_year'])) if clean_val(row['release_year']) else None
        rating = clean_val(row['rating']) or 'Unrated'
        duration_raw = clean_val(row['duration']) or ''
        listed_in_raw = clean_val(row['listed_in'])
        description = clean_val(row['description']) or ''
        
        duration_num = None
        duration_unit = None
        if duration_raw:
            match = re.search(r'(\d+)\s*(min|Season|Seasons)', duration_raw, re.IGNORECASE)
            if match:
                duration_num = int(match.group(1))
                unit = match.group(2).lower()
                duration_unit = 'Season(s)' if 'season' in unit else 'Minutes'
        
        added_year = None
        if date_added_raw:
            match_yr = re.search(r'\b(20\d{2}|19\d{2})\b', date_added_raw)
            if match_yr:
                added_year = int(match_yr.group(1))
                
        genres_list = [g.strip() for g in listed_in_raw.split(',') if g.strip()] if listed_in_raw else []
        cast_list = [c.strip() for c in cast_raw.split(',') if c.strip()] if cast_raw else []
        countries_list = [cnt.strip() for cnt in country_raw.split(',') if cnt.strip()] if country_raw else []
        directors_list = [d.strip() for d in director_raw.split(',') if d.strip()] if director_raw else []
        
        lang = detect_language(title, description, country_raw, cast_raw)
        
        # Tag Hindi / Marathi in genres
        if lang == 'Marathi' and 'Marathi Cinema' not in genres_list:
            genres_list.append('Marathi Cinema')
        elif lang == 'Hindi' and 'Hindi Cinema' not in genres_list:
            genres_list.append('Hindi Cinema')
            
        processed_titles.append({
            'id': show_id,
            'type': title_type,
            'title': title,
            'director': directors_list,
            'cast': cast_list,
            'country': countries_list,
            'date_added': date_added_raw,
            'added_year': added_year,
            'release_year': release_year,
            'rating': rating,
            'duration': duration_raw,
            'duration_num': duration_num,
            'duration_unit': duration_unit,
            'genres': genres_list,
            'language': lang,
            'description': description
        })

    # Summary Counters
    type_counts = Counter(t['type'] for t in processed_titles)
    genre_counts = Counter()
    country_counts = Counter()
    rating_counts = Counter()
    year_counts = Counter()
    lang_counts = Counter(t['language'] for t in processed_titles)

    added_year_counts = Counter()
    for t in processed_titles:
        for g in t['genres']:
            genre_counts[g] += 1
        for c in t['country']:
            country_counts[c] += 1
        if t['rating']:
            rating_counts[t['rating']] += 1
        if t['release_year']:
            year_counts[t['release_year']] += 1
        if t.get('added_year'):
            added_year_counts[t['added_year']] += 1

    summary_data = {
        'total_titles': len(processed_titles),
        'movies_count': type_counts['Movie'],
        'tv_shows_count': type_counts['TV Show'],
        'language_breakdown': dict(lang_counts),
        'type_breakdown': dict(type_counts),
        'top_genres': dict(genre_counts.most_common(15)),
        'top_countries': dict(country_counts.most_common(15)),
        'ratings_breakdown': dict(rating_counts),
        'release_year_distribution': dict(sorted(year_counts.items())),
        'added_year_distribution': dict(sorted(added_year_counts.items())),
        'min_year': min(year_counts.keys()) if year_counts else 1925,
        'max_year': max(year_counts.keys()) if year_counts else 2022
    }

    full_payload = {
        'summary': summary_data,
        'titles': processed_titles
    }

    json_path = os.path.join(WORKSPACE_DIR, 'netflix_data.json')
    with open(json_path, 'w', encoding='utf-8') as jf:
        json.dump(full_payload, jf, indent=2, ensure_ascii=False)

    print(f"Data processing complete! Total processed titles: {len(processed_titles)}")
    print(f"Language distribution: {dict(lang_counts)}")

if __name__ == '__main__':
    process_dataset()
