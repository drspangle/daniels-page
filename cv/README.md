# CV Source

This directory contains the LaTeX source used to generate Daniel Smullen's CV.

- `main.tex` is the primary ModernCV source.
- `publications.bib` mirrors the refereed publication list on the public website and includes DOI metadata where available.
- `reports.bib` contains the dissertation and sponsored technical reports.
- The public site currently serves the generated PDF from `resources/Daniel_Smullen_CV.pdf`.

Once a TeX distribution with `moderncv`, `tikz`, `multibib`, and `IEEEtran.bst` is available, build from this directory and copy the rendered PDF to `../resources/Daniel_Smullen_CV.pdf`.

The local preview build was generated with XeLaTeX:

```powershell
xelatex -interaction=nonstopmode -halt-on-error -output-directory=_build main.tex
bibtex _build\main
bibtex _build\reports
xelatex -interaction=nonstopmode -halt-on-error -output-directory=_build main.tex
xelatex -interaction=nonstopmode -halt-on-error -output-directory=_build main.tex
```

Preview PDFs and LaTeX byproducts are written to `_build/` and are intentionally ignored by Git.

Tectonic can also build the PDF and run BibTeX automatically. From this directory, create `_build/` and run `tectonic --outdir _build main.tex`, then copy `_build/main.pdf` to `../resources/Daniel_Smullen_CV.pdf`.
