/* Cultured Machine — inline glossary preview
   Shows a short definition on hover (desktop) or tap (touch) for any link
   that points at a glossary entry (wiki/index.html#<id>), so readers don't
   have to leave the page to see what a term means.

   IMPORTANT — keep this in sync with wiki/index.html: whenever a term is
   added to the glossary, add a matching one-line entry below. See
   EDITORIAL.md "Glossary preview tooltips" for the maintenance rule.
*/
(function () {
  "use strict";

  // id -> [Term label, one-sentence plain-English blurb]
  var GLOSSARY = {
    "admet": ["ADMET", "The five properties — Absorption, Distribution, Metabolism, Excretion, Toxicity — that determine whether a drug behaves safely in the body, not just whether it hits its target."],
    "ai-agent": ["AI agent", "An AI system built on a language model but able to take multi-step actions on its own — searching, running code, calling other tools — rather than answering one question at a time."],
    "antibody-drug-conjugate": ["Antibody-drug conjugate (ADC)", "A cancer drug that uses an antibody to deliver a toxic chemotherapy payload directly to tumor cells, sparing healthy tissue."],
    "aptamer": ["Aptamer", "A short strand of DNA or RNA folded so that it grips one chosen molecule — an antibody's job done with genetic letters; many are built to glow while holding their target."],
    "binding-affinity": ["Binding affinity", "How tightly two molecules stick together, usually reported as a dissociation constant (KD); the smaller the number, the tighter the grip."],
    "bispecific-antibody": ["Bispecific antibody", "An engineered antibody built to grip two different targets at once — often a tumor protein with one arm and an immune cell with the other."],
    "car-t": ["CAR T-cell therapy", "A therapy that re-arms a patient\u0027s own T-cells with a receptor for a chosen tumour protein \u2014 so it only works if the tumour actually displays that protein."],
    "cdr": ["CDR (complementarity-determining region)", "The small loops at the tip of an antibody that actually touch its target — nearly all of an antibody's specificity lives here."],
    "checkpoint-inhibitor": ["Checkpoint inhibitor", "A drug that releases one of the immune system's own “brakes,” freeing T-cells to attack cancer cells that would otherwise hide from them. Keytruda is the best-known example."],
    "codon": ["Codon", "A three-letter DNA or RNA word that tells a cell which amino acid to add next; most amino acids have several synonymous codons, and the choice between them is not neutral."],
    "crispr": ["CRISPR", "A gene-editing technique that uses a guide molecule to take a cutting enzyme to a chosen spot in DNA; in research, used to disrupt genes one at a time and see what each does."],
    "crispri": ["CRISPRi (CRISPR interference)", "A way to turn a gene down rather than cut it out \u2014 a disabled cutting enzyme parks on the gene and blocks it from being copied into a message, reversibly."],
    "cryo-em": ["Cryo-EM", "A method that freezes samples and images thousands of single particles with an electron microscope, then combines the images by software into a 3D map of a molecule's shape."],
    "de-novo-protein-design": ["De novo protein design", "Building a brand-new protein on a computer — choosing a sequence that folds into a shape and does a job no natural protein does — rather than tweaking an existing one."],
    "dna-methylation": ["DNA methylation", "A chemical tag attached to DNA that helps switch genes on or off without changing the underlying sequence; patterns of it are often disrupted in cancer."],
    "foundation-model": ["Foundation model", "A large AI model trained on a huge, broad dataset so it learns general patterns that can be reused or fine-tuned for many specific tasks."],
    "genome-language-model": ["Genome language model", "An AI system trained on real DNA sequences to learn the statistical rules of what makes a stretch of DNA capable of coding for working biology."],
    "glp-1": ["GLP-1", "A natural gut hormone that triggers insulin release and signals fullness; drugs that mimic it (semaglutide, tirzepatide) are used for diabetes and weight loss."],
    "gpcr": ["GPCR", "A receptor protein in the cell membrane that relays signals into the cell; a large share of approved drugs act on this family, but antibodies have found it hard to target."],
    "diffusion-model": ["Diffusion model", "An AI that makes something new by starting from random noise and cleaning it up step by step; in biology it builds 3D shapes for proteins, RNA or DNA."],
    "kinase": ["Kinase", "An enzyme that sticks a phosphate tag onto another protein, switching it on or off; many cancer drugs work by blocking one."],
    "ind": ["IND application", "The application a company must file with the FDA before testing an experimental drug in people for the first time."],
    "kappa-opioid-receptor": ["Kappa opioid receptor (KOR)", "A brain receptor linked to pain, sedation, and negative mood states, studied as a drug target for depression."],
    "lipid-nanoparticle": ["Lipid nanoparticle (LNP)", "A microscopic fat-based capsule that carries fragile drugs, such as mRNA, into cells; its design largely decides which tissues the drug reaches."],
    "madrs": ["MADRS scale", "A 10-item, clinician-scored questionnaire used to measure how severe a person's depression is in clinical trials."],
    "mdd": ["Major depressive disorder", "A diagnosis of persistent low mood or loss of interest lasting at least two weeks and severe enough to disrupt daily life."],
    "macrocyclic-peptide": ["Macrocyclic peptide", "A short chain of amino acids joined into a ring, sturdier than a straight chain; making them work as pills rather than injections is the main open problem."],
    "miniprotein": ["Miniprotein", "A very small protein, much smaller than an antibody, designed to fold stably and grip a chosen target tightly."],
    "mrna": ["mRNA", "The molecule that carries genetic instructions from DNA to a cell's protein-making machinery; synthetic mRNA is the basis of mRNA vaccines."],
    "neoantigen": ["Neoantigen", "A new protein fragment on a cancer cell caused by a tumor mutation — unique enough that the immune system can be trained to recognize and attack it."],
    "non-coding-variant": ["Non-coding variant", "A DNA change outside the protein-spelling regions, often in switches that control genes; most disease-linked changes are here."],
    "phase-trials": ["Phase 1 / 2 / 3 trials", "The three stages of human testing a drug must pass, moving from safety in a small group (Phase 1) to definitive proof it works (Phase 3)."],
    "placebo-response": ["Placebo response", "Genuine symptom improvement in trial participants given an inactive treatment, which makes proving a drug's real effect harder — especially in depression trials."],
    "protac": ["PROTAC", "A two-ended drug that links a disease-causing protein to the cell's own disposal machinery so the protein is destroyed, not just blocked."],
    "protein-language-model": ["Protein language model", "An AI system trained on huge numbers of real protein sequences to learn what makes a sequence “look” natural and fold correctly, the way a text model learns language."],
    "receptor-antagonist": ["Receptor antagonist", "A drug that binds a cell receptor and blocks it from being activated, effectively switching that receptor off."],
    "ribozyme": ["Ribozyme", "An RNA molecule that works like an enzyme, usually cutting or joining other RNA; it only works if it folds into exactly the right 3D shape."],
    "rna-splicing": ["RNA splicing", "The process that edits a genetic message into different combinations before it's turned into protein; cancers can splice genes abnormally, creating tumor-specific drug targets."],
    "scaling-law": ["Scaling law", "A measured relationship between what you feed a model \u2014 data, parameters, compute \u2014 and how well it performs, letting you predict what a bigger training run would buy."],
    "transcription-factor": ["Transcription factor", "A protein that controls which genes in a cell are switched on or off, and so which “identity” a cell takes on."],
    "transcriptome": ["Transcriptome", "The full set of genes a cell is actively using at a given moment — a snapshot of its state that AI models can learn to interpret."],
    "tslp": ["TSLP", "A signaling protein released by airway cells that sits near the top of the inflammatory chain behind asthma; blocking it early can dial down several downstream immune pathways at once."],
    "virtual-cell": ["Virtual cell", "A computer model trained on real cell measurements to predict how a cell responds to a change, such as a gene knockout or a drug, before the experiment is run."],
    "world-model": ["World model", "An AI system that holds an evolving internal simulation of a system's state — like a virtual cell — that can be perturbed and queried repeatedly, rather than answering one question at a time."]
  };

  var isTouch = window.matchMedia && window.matchMedia("(hover: none)").matches;
  var activePopover = null;
  var activeLink = null;
  var showTimer = null;

  function idFromHref(href) {
    var i = href.indexOf("#");
    return i === -1 ? null : href.slice(i + 1);
  }

  function closePopover() {
    clearTimeout(showTimer);
    if (activePopover && activePopover.parentNode) {
      activePopover.parentNode.removeChild(activePopover);
    }
    activePopover = null;
    activeLink = null;
  }

  function positionPopover(pop, link) {
    var r = link.getBoundingClientRect();
    var pw = pop.offsetWidth;
    var ph = pop.offsetHeight;
    var left = r.left + r.width / 2 - pw / 2;
    left = Math.max(8, Math.min(left, window.innerWidth - pw - 8));
    var top = r.top - ph - 10;
    var below = false;
    if (top < 8) {
      top = r.bottom + 10;
      below = true;
    }
    pop.style.left = (left + window.scrollX) + "px";
    pop.style.top = (top + window.scrollY) + "px";
    pop.classList.toggle("below", below);
    var arrowLeft = (r.left + r.width / 2 - left);
    arrowLeft = Math.max(14, Math.min(arrowLeft, pw - 14));
    pop.style.setProperty("--arrow-left", arrowLeft + "px");
  }

  function openPopover(link, entry) {
    if (activeLink === link) return;
    closePopover();

    var pop = document.createElement("div");
    pop.className = "glossary-popover";
    pop.setAttribute("role", "tooltip");

    var title = document.createElement("div");
    title.className = "glossary-popover-title";
    title.textContent = entry[0];

    var body = document.createElement("div");
    body.className = "glossary-popover-body";
    body.textContent = entry[1];

    pop.appendChild(title);
    pop.appendChild(body);

    if (isTouch) {
      var more = document.createElement("a");
      more.className = "glossary-popover-more";
      more.href = link.getAttribute("href");
      more.textContent = "Read full entry →";
      pop.appendChild(more);
    }

    document.body.appendChild(pop);
    positionPopover(pop, link);
    activePopover = pop;
    activeLink = link;
  }

  function wireLink(link, entry) {
    link.classList.add("glossary-term-link");
    link.setAttribute("aria-haspopup", "true");

    if (isTouch) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        if (activeLink === link) {
          closePopover();
        } else {
          openPopover(link, entry);
        }
      });
    } else {
      link.addEventListener("mouseenter", function () {
        clearTimeout(showTimer);
        showTimer = setTimeout(function () {
          openPopover(link, entry);
        }, 100);
      });
      link.addEventListener("mouseleave", function () {
        clearTimeout(showTimer);
        closePopover();
      });
      link.addEventListener("focus", function () {
        openPopover(link, entry);
      });
      link.addEventListener("blur", function () {
        closePopover();
      });
    }
  }

  function init() {
    var links = document.querySelectorAll('a[href*="#"]');
    for (var i = 0; i < links.length; i++) {
      var link = links[i];
      var id = idFromHref(link.getAttribute("href") || "");
      if (!id || !GLOSSARY[id]) continue;
      wireLink(link, GLOSSARY[id]);
    }

    document.addEventListener("click", function (e) {
      if (activePopover && !activePopover.contains(e.target) && e.target !== activeLink) {
        closePopover();
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") closePopover();
    });
    window.addEventListener("scroll", closePopover, { passive: true });
    window.addEventListener("resize", closePopover);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
