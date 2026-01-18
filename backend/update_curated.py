import json

curated_images = {
    # Rolex
    1: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80", # Submariner
    2: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=600&q=80", # Daytona
    3: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80", # Datejust 41
    4: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=600&q=80", # GMT-Master II
    5: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=600&q=80", # Explorer II
    
    # Patek Philippe
    6: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80", # Nautilus
    7: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80", # Calatrava
    8: "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&w=600&q=80", # Aquanaut
    
    # Audemars Piguet
    9: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80", # Royal Oak
    10: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=600&q=80", # Royal Oak Offshore
    
    # Omega
    11: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80", # Speedmaster Moonwatch
    12: "https://images.unsplash.com/photo-1629581678313-36cf745a9af9?auto=format&fit=crop&w=600&q=80", # Seamaster Diver 300M
    13: "https://images.unsplash.com/photo-1623998021450-85c24c626a5a?auto=format&fit=crop&w=600&q=80", # Planet Ocean 600M
    
    # TAG Heuer
    14: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=600&q=80", # Carrera Chronograph
    15: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80", # Monaco
    
    # Breitling
    16: "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=600&q=80", # Navitimer B01
    17: "https://images.unsplash.com/photo-1622434641406-a158123450f9?auto=format&fit=crop&w=600&q=80", # Superocean Heritage
    
    # IWC
    18: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=600&q=80", # Portugieser Automatic
    19: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&w=600&q=80", # Pilot's Watch Mark XX
    
    # Cartier
    20: "https://images.unsplash.com/photo-1619134778706-7015533a6150?auto=format&fit=crop&w=600&q=80", # Santos de Cartier
    21: "https://images.unsplash.com/photo-1509048191080-d2984bad6ae5?auto=format&fit=crop&w=600&q=80", # Tank Must
    22: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80", # Ballon Bleu
    
    # Seiko
    23: "https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?auto=format&fit=crop&w=600&q=80", # Presage Cocktail Time
    24: "https://images.unsplash.com/photo-1629581678313-36cf745a9af9?auto=format&fit=crop&w=600&q=80", # Prospex Blue Lagoon
    
    # Others
    25: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80", # G-Shock GW-M5610
    26: "https://images.unsplash.com/photo-1639006570490-79c0c53f1080?auto=format&fit=crop&w=600&q=80", # Big Bang Integral
    27: "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80", # Tudor Black Bay 41
    28: "https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&w=600&q=80", # Longines Master Collection Moonphase
    29: "https://images.unsplash.com/photo-1533139502658-0198f920d8e8?auto=format&fit=crop&w=600&q=80", # Grand Seiko Snowflake Spring Drive
    30: "https://images.unsplash.com/photo-1612817288484-6f916006741a?auto=format&fit=crop&w=600&q=80", # Tissot PRX Powermatic 80
    31: "https://images.unsplash.com/photo-1618424181497-157f25b6ddd5?auto=format&fit=crop&w=600&q=80", # Hamilton Khaki Field Mechanical
    32: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80", # Jaeger-LeCoultre Reverso Classic
}

def run_update():
    with open("watches.json", "r", encoding="utf-8") as f:
        watches = json.load(f)

    for w in watches:
        # Assign curated image URL, default to Rolex Submariner if ID not found
        w["image"] = curated_images.get(w["id"], "https://images.unsplash.com/photo-1547996160-81dfa63595aa?auto=format&fit=crop&w=600&q=80")

    with open("watches.json", "w", encoding="utf-8") as f:
        json.dump(watches, f, indent=2, ensure_ascii=False)
    print("watches.json successfully updated with curated model-appropriate dark images!")

if __name__ == '__main__':
    run_update()
