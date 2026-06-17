#!/usr/bin/env python3
# ══════════════════════════════════════════════════════════════
#   Arshman Aijaz  ·  AI Engineer  ·  Pakistan 🇵🇰
# ══════════════════════════════════════════════════════════════

class ArshmanAijaz:

    def __init__(self):
        self.name         = "Arshman Aijaz"
        self.role         = "AI Engineer & ML Enthusiast"
        self.location     = "Pakistan 🇵🇰"
        self.email        = "arshmanhussain24@gmail.com"
        self.github       = "https://github.com/arshmanhussain"
        self.linkedin     = "https://www.linkedin.com/in/arshman-hussain-b3235733b/"

        self.currently    = "🔭 Building cutting-edge AI & ML projects"
        self.learning     = "🌱 Deep Learning, LLMs & Advanced ML techniques"
        self.collaborate  = "👯 Open-source Python & AI projects"
        self.help_needed  = "🤝 Machine Learning model optimization"
        self.ask_me_about = "💬 Python Automation & APIs"
        self.writing      = "📝 Articles — Coming Soon 🚀"
        self.superpower   = "⚡ If it can be automated — I WILL automate it"

        self.ai_ml_stack  = ["PyTorch", "TensorFlow", "Scikit-Learn", "Pandas", "NumPy"]
        self.web_stack    = ["Django", "Flask", "React", "Node.js", "TailwindCSS", "TypeScript", "TSX"]
        self.languages    = ["Python 🐍", "JavaScript", "C++", "HTML5", "CSS3"]
        self.devops       = ["Docker", "Nginx", "Git", "Linux"]
        self.databases    = ["MySQL"]

    def life_motto(self) -> str:
        return "Code. Learn. Build. Repeat. 🚀"

    def __repr__(self) -> str:
        return f"<AIEngineer | {self.name} | Pakistan 🇵🇰>"

me = ArshmanAijaz()
print(me.life_motto())
# >>> Code. Learn. Build. Repeat. 🚀