import json

dark_watch_images = [
    "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1629581678313-36cf745a9af9?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1623998021450-85c24c626a5a?auto=format&fit=crop&w=600&q=80",
    "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=600&q=80"
]

reviews_pool = [
    {"comment": "An absolute masterpiece. The craftsmanship and attention to detail is second to none.", "rating": 5},
    {"comment": "Stunning timepiece. It gets compliments every time I wear it. Extremely accurate movement.", "rating": 5},
    {"comment": "A classic addition to my collection. Delivery was secure and fully insured.", "rating": 5},
    {"comment": "Incredible build quality. The bezel action is extremely satisfying.", "rating": 5},
    {"comment": "Pure elegance. Perfect size and sits beautifully on the wrist.", "rating": 5},
    {"comment": "A legendary watch for a reason. Worth every penny.", "rating": 5},
    {"comment": "Extremely pleased with this purchase. Outstanding service and authentic packaging.", "rating": 5},
    {"comment": "Excellent quality, though the power reserve is slightly less than advertised. Still a solid 4 stars.", "rating": 4},
    {"comment": "Beautiful design, but the bracelet scratch-resistance could be slightly better. Very good watch overall.", "rating": 4},
    {"comment": "Classic heritage timepiece. Highly recommend for any serious collector.", "rating": 5}
]

authors = ["Robert H.", "Alexander V.", "Julian M.", "Sophia L.", "Marcus G.", "Elena P.", "Victor K.", "Diana M.", "Thomas B."]

def run_update():
    with open("watches.json", "r", encoding="utf-8") as f:
        watches = json.load(f)

    for w in watches:
        # Deterministically assign dark themed image
        w["image"] = dark_watch_images[w["id"] % len(dark_watch_images)]
        
        # Populate reviews_list
        num_reviews = (w["id"] % 2) + 2  # 2 or 3 reviews
        w_reviews = []
        for i in range(num_reviews):
            rev_idx = (w["id"] + i) % len(reviews_pool)
            rev = reviews_pool[rev_idx].copy()
            auth = authors[(w["id"] + i) % len(authors)]
            
            day = 1 + (w["id"] + i * 7) % 28
            month = 4 + (w["id"] + i) % 3  # April, May, or June
            date_str = f"2026-0{month}-{day:02d}"
            
            w_reviews.append({
                "author": auth,
                "rating": rev["rating"],
                "comment": rev["comment"],
                "date": date_str
            })
        
        w["reviews_list"] = w_reviews
        
        # Recalculate average rating and reviews count
        total_rating = sum(r["rating"] for r in w_reviews)
        w["rating"] = round(total_rating / len(w_reviews), 2)
        w["reviews"] = len(w_reviews)

    with open("watches.json", "w", encoding="utf-8") as f:
        json.dump(watches, f, indent=2, ensure_ascii=False)
    print("watches.json updated successfully with dark watch images and reviews!")

if __name__ == '__main__':
    run_update()


# Dev checkpoint: feat: implement JSON database management utility scripts (2026-01-07 17:40:00)
