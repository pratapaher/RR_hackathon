"""Generate the official methodology PDF into frontend/public. Run: cd /app/backend && python make_pdf.py"""
from pathlib import Path
from fpdf import FPDF

OUT = Path(__file__).resolve().parent.parent / "frontend" / "public" / "RR-SupeRR-Selector-S2-Methodology.pdf"
PINK, NAVY, GOLD, GREY = (234, 27, 132), (0, 29, 72), (234, 168, 34), (70, 80, 100)

BAT = [
    ("Suryakumar Yadav", 196.4, 162.1, 88, "Gold Standard Benchmark"),
    ("Heinrich Klaasen", 198.8, 165.2, 85, "Gold Standard Benchmark"),
    ("Shashank Singh", 184.2, 148.5, 82, "Priority Mini-Auction Target"),
    ("Nicholas Pooran", 179.5, 155.0, 79, "Trade Window Target"),
    ("Tristan Stubbs", 185.1, 158.0, 81, "Trade Window Target"),
    ("Tim David", 178.6, 156.4, 76, "Trade Window Target"),
    ("Ashutosh Sharma", 181.3, 152.0, 78, "High-Value Auction Pick"),
    ("Rinku Singh", 172.4, 146.8, 84, "Trade Window Target"),
    ("David Miller", 162.8, 139.2, 80, "Auction / Trade Target"),
    ("Naman Dhir", 174.5, 149.0, 74, "Scouting / Auction Target"),
]
BOWL = [
    ("Jasprit Bumrah", 6.78, 6.55, 44.8, 13.2, "Gold Standard Benchmark"),
    ("Sunil Narine", 6.92, 6.48, 42.1, 15.6, "Gold Standard Benchmark"),
    ("Rashid Khan", 7.45, 6.82, 39.5, 14.1, "Gold Standard Benchmark"),
    ("Mitchell Santner", 7.18, 6.90, 41.2, 16.8, "Priority Auction Target"),
    ("Matheesha Pathirana", 8.15, 8.02, 43.5, 11.4, "Trade Window Target"),
    ("Arshdeep Singh", 8.62, 8.45, 38.2, 13.8, "High-Priority Auction Target"),
    ("Josh Hazlewood", 7.88, 7.60, 42.0, 14.5, "Auction Target"),
    ("Adam Zampa", 7.94, 7.72, 37.6, 15.0, "Re-acquisition Target"),
    ("Kuldeep Yadav", 7.62, 7.20, 38.9, 14.8, "Trade Window Target"),
    ("Jamie Overton", 8.85, 8.60, 36.4, 15.2, "Depth Auction Target"),
]


class PDF(FPDF):
    def header(self):
        self.set_fill_color(*NAVY)
        self.rect(0, 0, 210, 18, "F")
        self.set_fill_color(*PINK)
        self.rect(0, 18, 210, 1.2, "F")
        self.set_xy(12, 5)
        self.set_font("Helvetica", "B", 11)
        self.set_text_color(255, 255, 255)
        self.cell(0, 8, "RAJASTHAN ROYALS  |  SUPERR SELECTOR S2  |  IPL 2027 AUCTION INTELLIGENCE")
        self.ln(18)

    def footer(self):
        self.set_y(-12)
        self.set_font("Helvetica", "", 8)
        self.set_text_color(*GREY)
        self.cell(0, 6, f"Methodology Report  -  page {self.page_no()}", align="C")

    def hd(self, txt, color=PINK):
        self.ln(3)
        self.set_font("Helvetica", "B", 14)
        self.set_text_color(*color)
        self.cell(0, 8, txt, new_x="LMARGIN", new_y="NEXT")
        self.set_text_color(30, 30, 40)

    def para(self, txt):
        self.set_font("Helvetica", "", 10)
        self.set_text_color(40, 45, 60)
        self.multi_cell(0, 5.4, txt)
        self.ln(1.5)


def table(pdf, head, rows, widths):
    pdf.set_font("Helvetica", "B", 9)
    pdf.set_fill_color(*NAVY)
    pdf.set_text_color(255, 255, 255)
    for h_, w in zip(head, widths):
        pdf.cell(w, 7, h_, border=0, fill=True, align="C")
    pdf.ln()
    pdf.set_font("Helvetica", "", 9)
    for i, r in enumerate(rows):
        pdf.set_fill_color(*((252, 236, 245) if i % 2 == 0 else (255, 255, 255)))
        pdf.set_text_color(30, 30, 40)
        for v, w in zip(r, widths):
            pdf.cell(w, 6.5, str(v), fill=True, align="C")
        pdf.ln()


pdf = PDF()
pdf.set_auto_page_break(True, 16)
pdf.add_page()
pdf.set_font("Helvetica", "B", 26)
pdf.set_text_color(*NAVY)
pdf.multi_cell(0, 11, "Why Positive Delta Lift\nWins Trophies")
pdf.set_font("Helvetica", "", 11)
pdf.set_text_color(*PINK)
pdf.cell(0, 7, "Official Methodology - Top 10 Clutch Batters & Top 10 High-Pressure Bowlers", new_x="LMARGIN", new_y="NEXT")

pdf.hd("1. Thesis")
pdf.para("T20 titles are decided in roughly 30-40 high-leverage deliveries per match. Career averages blend those moments "
      "with low-pressure overs and hide who actually performs when it matters. We therefore rank players only by how "
      "their output changes under pressure relative to their own baseline - the Delta Lift.")

pdf.hd("2. Defining a High-Pressure Delivery")
pdf.para("A delivery is tagged High-Pressure (HP) if ANY of the following is true at the moment it is bowled:\n"
      "  - Required run rate >= 10.0 in a chase (second innings)\n"
      "  - Overs 16-20 with match win-probability between 25% and 75%\n"
      "  - Batting side 3+ wickets down inside the powerplay (collapse state)\n"
      "Sample: IPL 2022-2026 seasons, minimum 120 HP balls faced / 90 HP balls bowled.")

pdf.hd("3. Core Metrics")
pdf.para("Delta-SR (batters) = HP Strike Rate - Baseline Strike Rate. Positive = player accelerates under pressure.\n"
      "Delta-Econ (bowlers) = HP Economy - Baseline Economy. Closer to zero = bowler holds control; IPL average drift is +0.85 RPO.\n"
      "Economy Hold % = 100 - (Delta-Econ / Baseline Econ x 100).\n"
      "PDI - Pressure Delivery Index (0-100%) = share of HP innings/spells in which the player beat the match-state par "
      "(batters: scored at or above the RRR; bowlers: conceded below the RRR).\n"
      "Dot % = share of dot balls in HP phases (higher is better for bowlers, lower is better for batters).")

pdf.hd("4. Composite Ranking")
pdf.para("Rank Score = 0.40 x normalised Delta-Lift + 0.30 x PDI + 0.15 x HP output (SR / inverse Econ) "
      "+ 0.15 x Sawai Mansingh Stadium fit weighting. Ties broken by HP sample size.")

pdf.hd("5. Sawai Mansingh Stadium (Jaipur) Weighting")
pdf.para("SMS Stadium plays large: ~80m straight and ~75m square boundaries, a surface that grips for spin from over 7, and "
      "dew in late evening fixtures. Batters gain weight for six-hitting distance and sweep/ramp access vs spin; bowlers gain "
      "weight for stump-to-stump lines, dot-ball control and hard-length bounce.")

pdf.add_page()
pdf.hd("6. Top 10 Clutch Batters")
table(pdf, ["#", "Player", "HP SR", "Base SR", "Delta-SR", "PDI", "Route"],
      [(i + 1, n, hp, b, f"+{hp - b:.1f}", f"{pdi}%", r) for i, (n, hp, b, pdi, r) in enumerate(BAT)],
      [8, 40, 18, 18, 18, 14, 70])
pdf.ln(4)
pdf.hd("7. Top 10 High-Pressure Bowlers")
table(pdf, ["#", "Player", "HP Econ", "Base", "Delta", "Dot %", "Wkt SR", "Route"],
      [(i + 1, n, f"{hp:.2f}", f"{b:.2f}", f"+{hp - b:.2f}", d, w, r) for i, (n, hp, b, d, w, r) in enumerate(BOWL)],
      [8, 40, 18, 15, 15, 15, 15, 60])

pdf.hd("8. Squad Gaps Addressed")
pdf.para("Gap 1 - Death-overs finishing over-reliant on Shimron Hetmyer at No. 6/7  ->  Shashank Singh (Delta-SR +35.7).\n"
      "Gap 2 - No Indian left-arm death partner for Sandeep Sharma  ->  Arshdeep Singh (HP Econ 8.62, Wkt SR 13.8).\n"
      "Gap 3 - Middle-overs control spin for Jaipur's big square boundaries  ->  Mitchell Santner (41.2% HP dots).")

pdf.hd("9. IPL 2027 Mini-Auction Purse Plan (est. Rs 32.5 Cr)", GOLD)
table(pdf, ["Target", "Floor (Cr)", "Expected (Cr)", "Ceiling (Cr)", "Fallback"],
      [("Arshdeep Singh", 11.0, 13.0, 16.5, "Pathirana (trade)"),
       ("Shashank Singh", 7.0, 8.5, 11.0, "Ashutosh Sharma"),
       ("Mitchell Santner", 3.5, 4.5, 6.5, "Adam Zampa")],
      [42, 28, 30, 28, 58])
pdf.ln(3)
pdf.para("Balanced plan commits Rs 26.0 Cr and keeps Rs 6.5 Cr; a Rs 4.0 Cr reserve is protected for four base-price squad-fill slots. "
      "Ceiling-on-all (Rs 34.0 Cr) breaks the reserve, so RR walk away from at least one ceiling bid.")

pdf.hd("10. Pressure Scenario Simulator")
pdf.para("For a chase state (Target, Balls Remaining, Wickets Down) the chasing side is placed at 92% of pro-rata target. "
      "RRR = runs needed / balls x 6. Each batter's conversion probability is a logistic function of HP-SR capacity vs RRR, "
      "adjusted by PDI, collapse-crisis and tight-chase telemetry; bowlers are scored on HP economy leakage vs RRR, adjusted "
      "by PDI, death-overs telemetry and tail exposure.")

OUT.parent.mkdir(parents=True, exist_ok=True)
pdf.output(str(OUT))
print("wrote", OUT)
