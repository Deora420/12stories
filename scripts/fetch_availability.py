#!/usr/bin/env python3
"""Fetch Airbnb iCal for 10 Sector 52 listings -> assets/availability.json"""
import json,re,urllib.request,datetime
ICAL={301: 'https://www.airbnb.co.in/calendar/ical/t/fe7f084f4c2b4782889ca32d15b922f5.ics', 302: 'https://www.airbnb.co.in/calendar/ical/t/258668c16ea441b3adae7555960f2b71.ics', 303: 'https://www.airbnb.co.in/calendar/ical/t/57f229604d3a4fbeaca670c06ea1cfa8.ics', 304: 'https://www.airbnb.co.in/calendar/ical/t/9043fa5a710648ad963be2c8747ec36b.ics', 305: 'https://www.airbnb.co.in/calendar/ical/t/5d484d2203b34a039e082d8fefc22a97.ics', 306: 'https://www.airbnb.co.in/calendar/ical/t/90edc14f63304cb1a570f4e4c3929c6c.ics', 307: 'https://www.airbnb.co.in/calendar/ical/t/9d6cbdd7119c454d91852f9ba64c76c7.ics', 308: 'https://www.airbnb.co.in/calendar/ical/t/4dc0f48272bb4f38869b5a58055e212f.ics', 309: 'https://www.airbnb.co.in/calendar/ical/t/546401cd7a1f4933bab110ba3c85b5c3.ics', 401: 'https://www.airbnb.co.in/calendar/ical/t/94e03fa77a7244e280ab4e41d1853d70.ics'}
out={"updated":datetime.datetime.utcnow().isoformat()+"Z","rooms":{}}
for room,url in ICAL.items():
    try:
        t=urllib.request.urlopen(url,timeout=30).read().decode()
        busy=[]
        for ev in t.split("BEGIN:VEVENT")[1:]:
            s=re.search(r"DTSTART[^:]*:(\d{8})",ev);e=re.search(r"DTEND[^:]*:(\d{8})",ev)
            if s and e:
                f=lambda x:x[:4]+"-"+x[4:6]+"-"+x[6:8]
                busy.append([f(s.group(1)),f(e.group(1))])
        out["rooms"][str(room)]=busy
    except Exception as ex:
        out["rooms"][str(room)]=[];print(room,"ERR",ex)
open("assets/availability.json","w").write(json.dumps(out))
print("wrote",out["updated"],{k:len(v) for k,v in out["rooms"].items()})
