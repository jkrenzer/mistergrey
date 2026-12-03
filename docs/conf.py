"""Sphinx configuration for the Stage 0 documentation."""

project = "mistergrey"
extensions = ["myst_parser"]
source_suffix = {".md": "markdown"}
root_doc = "index"
exclude_patterns = ["_build"]
html_theme = "alabaster"
