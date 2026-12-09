---
layout: archive
title: "Research"
permalink: /research/
author_profile: true
---

<link rel="stylesheet" href="{{ '/assets/css/research-motion.css' | relative_url }}">

<div class="research-page" id="research-motion-page">
  <div class="research-motion-toolbar"><button type="button" id="classic-play" aria-pressed="false">Pause animations</button></div>
  <div class="research-topic-grid">
    <details class="research-topic" name="research-topics">
      <summary class="research-topic__summary">
        <h2 id="imperfect-evidence">
          <span class="research-topic__copy"><span class="research-topic__index">01</span><span class="research-topic__title">Reliable Inference from Imperfect Evidence</span><span class="research-topic__tagline">Causal inference, real-world evidence, and surrogate-powered inference</span></span>
          <span class="research-topic__toggle" aria-hidden="true"></span>
        </h2>
      <span class="research-motion">
      <span class="classic-example">Negative-control calibration</span>
      <canvas id="classic-control" role="img" aria-label="Under parallel trends and no anticipation, the baseline gap identifies a downward adjustment of the control trajectory. The observed control curve remains fixed. A copy of its post-intervention segment shifts downward by the baseline gap, giving the untreated counterfactual for the treated group. The remaining difference from the observed treated outcome is the treatment effect."></canvas>
      <span class="classic-legend"><span><i class="legend-control"></i>Observed control</span><span><i class="legend-treated"></i>Observed treated</span><span><i class="legend-counterfactual"></i>Untreated counterfactual</span></span>
      <span class="classic-caption" id="classic-note-1">Calibration under parallel trends and no anticipation.</span>
          </span>
      </summary>
      <section class="research-area" aria-labelledby="imperfect-evidence-detail">
    <button class="research-topic__back" type="button"><span aria-hidden="true">&larr;</span> Back to research areas</button>
    <header class="research-topic__detail-heading"><span aria-hidden="true">01</span><div><h2 id="imperfect-evidence-detail">Reliable Inference from Imperfect Evidence</h2><p>Causal inference, real-world evidence, and surrogate-powered inference</p></div></header>
    <p class="research-area__question">Can reliable conclusions be recovered when the variables we need are hidden and the labels we use may be wrong?</p>
    <div class="research-area__description">
      <p>My work turns auxiliary information into calibrated evidence. I use historical and negative controls to expose residual confounding, and flexible machine-learning methods to learn heterogeneous treatment effects and identify sharp sensitivity bounds when standard identifying assumptions may fail. More recently, I have extended this perspective to combining abundant but noisy auxiliary information with limited high-quality validation data.</p>
      <p>The unifying goal is to make hidden bias and imperfect labels empirically diagnosable, correctable, and useful for inference&mdash;rather than simply assuming them away.</p>
    </div>
    <div class="research-area__outlook"><strong>Current directions</strong><span>Foundation-model outputs as surrogates; multimodal negative controls; adaptive validation; and principled integration of randomized trials with real-world evidence.</span></div>
    <h3>Selected work</h3>
    <ul class="research-paper-list">
      <li>
        <div class="research-paper__body"><a href="/publications/#anchor">ANCHOR: Double Machine Learning for NCO-Calibrated Adaptive Marginal Sensitivity Bounds <span aria-hidden="true">&nearr;</span></a><p>Uses multiple negative control outcomes to calibrate adaptive sensitivity bounds for the average treatment effect on the treated, with double machine learning inference for a smooth conservative approximation.</p></div>
        <small>AOAS &middot; Accepted, 2026</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://arxiv.org/abs/2512.21826">Surrogate-Powered Inference: Regularization and Adaptivity <span aria-hidden="true">&nearr;</span></a><p>Combines validated labels and imperfect surrogates, using regularization and adaptive multiwave labeling to improve efficiency without sacrificing validity.</p></div>
        <small>Preprint, 2026+</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://www.nature.com/articles/s41746-025-01821-w">Negative-Control-Calibrated Difference-in-Difference Analyses <span aria-hidden="true">&nearr;</span></a><p>Uses pre- and post-intervention negative controls to detect and adjust for time-varying unmeasured confounding, while remaining robust to partially unreliable controls.</p></div>
        <small>npj Digital Medicine, 2025</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://proceedings.mlr.press/v202/tang23j.html">Difference-in-Differences Meets Tree-Based Methods <span aria-hidden="true">&nearr;</span></a><p>Learns heterogeneous treatment effects with a splitting rule that balances observed-data fit against violations of conditional parallel trends.</p></div>
        <small>ICML, 2023</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://proceedings.neurips.cc/paper_files/paper/2022/hash/2526d439030a3af95fc647dd20e9d049-Abstract-Conference.html">Debiased Causal Tree <span aria-hidden="true">&nearr;</span></a><p>Uses historical controls and confounding entropy to recover heterogeneous causal effects in the presence of unmeasured confounding.</p></div>
        <small>NeurIPS, 2022</small>
      </li>
    </ul>
      </section>
    </details>

    <details class="research-topic" name="research-topics">
      <summary class="research-topic__summary">
        <h2 id="collaborative-inference">
          <span class="research-topic__copy"><span class="research-topic__index">02</span><span class="research-topic__title">Collaborative Inference without Data Pooling</span><span class="research-topic__tagline">Distributed inference, heterogeneous populations, and reusable statistical summaries</span></span>
          <span class="research-topic__toggle" aria-hidden="true"></span>
        </h2>
      <span class="research-motion">
      <span class="classic-example">Sufficient statistics</span>
      <canvas id="classic-sufficient" role="img" aria-label="Three sites retain independent Bernoulli observations with a common success probability: 3 successes in 8 trials, 7 in 10, and 8 in 12. Only success counts and sample sizes are transmitted. The summary-based joint likelihood equals the pooled-data likelihood, with 18 successes in 30 trials."></canvas>
      <span class="classic-legend"><span><i class="legend-local"></i>Local</span><span><i class="legend-treated"></i>Summary-based</span><span><i class="legend-control"></i>Pooled data</span></span>
      <span class="classic-caption">Independent Bernoulli trials with a common success probability.</span>
          </span>
      </summary>
      <section class="research-area" aria-labelledby="collaborative-inference-detail">
    <button class="research-topic__back" type="button"><span aria-hidden="true">&larr;</span> Back to research areas</button>
    <header class="research-topic__detail-heading"><span aria-hidden="true">02</span><div><h2 id="collaborative-inference-detail">Collaborative Inference without Data Pooling</h2><p>Distributed inference, heterogeneous populations, and reusable statistical summaries</p></div></header>
    <p class="research-area__question">When data cannot move, what information should?</p>
    <div class="research-area__description">
      <p>I study how to retain the inferential value of pooled data when observations are distributed across institutions, heterogeneous across populations, or missing in incompatible blocks. My work first showed that more aggregation can hurt: the gain from larger samples must be balanced against bias from heterogeneity, and communication structure determines which sites should borrow from one another.</p>
      <p>My recent work shifts the focus from aggregating model parameters to sharing information-preserving statistical objects. Transfer functions can safely augment an internal study with blockwise-missing external data; distributed calibration can reproduce pooled-data treatment comparisons; and MOSAiC compresses entire local risk functions so that sites communicate once while supporting accurate, flexible downstream analyses.</p>
    </div>
    <div class="research-area__outlook"><strong>Current directions</strong><span>Reusable one-shot summaries; multimodal and blockwise-fragmented studies; federated foundation models; and statistically principled collaboration among distributed AI agents.</span></div>
    <h3>Selected work</h3>
    <ul class="research-paper-list">
      <li>
        <div class="research-paper__body"><a href="https://doi.org/10.1080/01621459.2026.2698025">MOSAiC: Multi-site One-Shot Aggregation of Compressed Risk Functions <span aria-hidden="true">&nearr;</span></a><p>Uses tensor-train compression to communicate local risk functions once, attaining pooled-like accuracy and enabling new submodel analyses without further site queries.</p></div>
        <small>JASA, 2026</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://arxiv.org/abs/2509.23664">Collaborative Indirect Treatment Comparisons with Multiple Distributed Single-Arm Trials <span aria-hidden="true">&nearr;</span></a><p>Provides doubly robust, pooled-equivalent treatment comparisons across isolated single-arm trials using only two communication rounds.</p></div>
        <small>Preprint, 2026+</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://arxiv.org/abs/2508.16902">Efficient Semiparametric Inference for Distributed Data with Blockwise Missingness <span aria-hidden="true">&nearr;</span></a><p>Develops one-round, do-no-harm augmentation that can attain the semiparametric efficiency bound while scaling to many external sites.</p></div>
        <small>Preprint, 2026+</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://proceedings.mlr.press/v195/zhao23b.html">The Aggregation&ndash;Heterogeneity Trade-off in Federated Learning <span aria-hidden="true">&nearr;</span></a><p>Shows why more data can be harmful under heterogeneity and characterizes when selective, neighbor-based aggregation is minimax optimal.</p></div>
        <small>COLT, 2023</small>
      </li>
    </ul>
      </section>
    </details>

    <details class="research-topic" name="research-topics">
      <summary class="research-topic__summary">
        <h2 id="adaptive-verifiable-ai">
          <span class="research-topic__copy"><span class="research-topic__index">03</span><span class="research-topic__title">Statistical Foundations for Adaptive and Verifiable AI</span><span class="research-topic__tagline">Generalization, knowledge retention, and statistical content provenance</span></span>
          <span class="research-topic__toggle" aria-hidden="true"></span>
        </h2>
      <span class="research-motion">
      <span class="classic-example">Double descent</span>
      <canvas id="classic-descent" role="img" aria-label="Schematic training and test risk as model capacity increases. Training risk reaches zero at the interpolation threshold. Test risk first decreases, rises near the threshold, and decreases again in the overparameterized regime."></canvas>
      <span class="classic-legend"><span><i class="legend-control"></i>Training risk</span><span><i class="legend-treated"></i>Test risk</span></span>
      <span class="classic-caption" id="classic-note-3">Test risk can decrease beyond the interpolation threshold.</span>
          </span>
      </summary>
      <section class="research-area" aria-labelledby="adaptive-verifiable-ai-detail">
    <button class="research-topic__back" type="button"><span aria-hidden="true">&larr;</span> Back to research areas</button>
    <header class="research-topic__detail-heading"><span aria-hidden="true">03</span><div><h2 id="adaptive-verifiable-ai-detail">Statistical Foundations for Adaptive and Verifiable AI</h2><p>Generalization, knowledge retention, and statistical content provenance</p></div></header>
    <p class="research-area__question">How can modern learning systems remain understandable and verifiable as models, tasks, and their outputs evolve?</p>
    <div class="research-area__description">
      <p>I am interested in using rigorous statistical tools, such as non-asymptotic theory and optimal testing, to study the full lifecycle of modern learning systems. On the learning side, I investigate why overparameterized neural networks generalize and how continual-learning algorithms balance forward transfer against retention of earlier knowledge. On the verification side, our team formulates LLM watermarking as a statistical testing problem and derives detection rules with explicit efficiency and optimality guarantees.</p>
      <p>A recurring theme is that familiar methods can fail in modern regimes: classical bias&ndash;variance intuition can miss the benefit of overparameterization, standard regularizers can be suboptimal across tasks, and additive watermark detectors lose robustness when humans edit generated text. The theory reveals these failure mechanisms and points to better procedures.</p>
    </div>
    <div class="research-area__outlook"><strong>Current directions</strong><span>Active and data-efficient learning; retrieval-augmented and knowledge-grounded systems; statistically principled benchmarking and evaluation of large language models; continual learning and model adaptation; and learning-system design that avoids shortcut solutions.</span></div>
    <h3>Selected work</h3>
    <ul class="research-paper-list">
      <li>
        <div class="research-paper__body"><a href="https://doi.org/10.1093/jrsssb/qkaf056">Robust Detection of Watermarks for Large Language Models under Human Edits <span aria-hidden="true">&nearr;</span></a><p>Introduces an adaptive truncated goodness-of-fit detector that remains optimal under substantial edits, where common sum-based rules lose robustness.</p></div>
        <small>JRSS-B, 2026</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://doi.org/10.1214/24-AOS2468">A Statistical Framework of Watermarks for Large Language Models <span aria-hidden="true">&nearr;</span></a><p>Connects pivots, false-negative efficiency, and minimax optimization to derive powerful and principled watermark detection rules.</p></div>
        <small>AoS, 2025</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://arxiv.org/abs/2106.04795">Nonasymptotic Theory for Two-Layer Neural Networks <span aria-hidden="true">&nearr;</span></a><p>Uses a ridge&ndash;lasso duality to explain double descent and when overparameterized networks can outperform their underparameterized counterparts.</p></div>
        <small>Preprint, 2025+</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://proceedings.mlr.press/v235/zhao24n.html">A Statistical Theory of Regularization-Based Continual Learning <span aria-hidden="true">&nearr;</span></a><p>Characterizes the forward&ndash;backward transfer trade-off and derives regularization schemes that match the order of an all-data oracle.</p></div>
        <small>ICML, 2024</small>
      </li>
    </ul>
      </section>
    </details>

    <details class="research-topic" name="research-topics">
      <summary class="research-topic__summary">
        <h2 id="structure-dynamics">
          <span class="research-topic__copy"><span class="research-topic__index">04</span><span class="research-topic__title">Learning Structure and Dynamics from Complex Data</span><span class="research-topic__tagline">Constrained geometry, dynamic graphs, and scientific machine learning</span></span>
          <span class="research-topic__toggle" aria-hidden="true"></span>
        </h2>
      <span class="research-motion">
      <span class="classic-example">Swiss roll: intrinsic geometry</span>
      <canvas id="classic-roll" role="img" aria-label="Two points on a two-dimensional Swiss roll embedded in three dimensions are close in Euclidean distance but far apart along the surface. Isometric unfolding preserves geodesic distance. The moving marker traces a geodesic, not a physical dynamical trajectory."></canvas>
      <span class="classic-legend"><span><i class="legend-control"></i>Euclidean distance</span><span><i class="legend-treated"></i>Geodesic distance</span></span>
      <span class="classic-caption" id="classic-note-4">Close in ambient space, distant along the surface.</span>
          </span>
      </summary>
      <section class="research-area" aria-labelledby="structure-dynamics-detail">
    <button class="research-topic__back" type="button"><span aria-hidden="true">&larr;</span> Back to research areas</button>
    <header class="research-topic__detail-heading"><span aria-hidden="true">04</span><div><h2 id="structure-dynamics-detail">Learning Structure and Dynamics from Complex Data</h2><p>Constrained geometry, dynamic graphs, and scientific machine learning</p></div></header>
    <p class="research-area__question">Can structure recover information that standard data representations appear to lose?</p>
    <div class="research-area__description">
      <p>I develop methods that use geometry, sparsity, and relational dynamics to reveal interactions hidden by nonstandard observations. CARE shows that although compositional measurements obscure absolute scale, sparsity and increasing dimension can restore identifiability: in sufficiently high dimensions, its precision-matrix estimator is minimax optimal and performs as if the latent basis were observed. Related work recovers nonlinear dependence graphs from asynchronous event streams and models out-of-distribution fluid dynamics through disentangled graph ODEs.</p>
      <p>This direction treats structure not as a complication to work around, but as information that can make otherwise difficult learning and inference problems solvable.</p>
    </div>
    <div class="research-area__outlook"><strong>Current directions</strong><span>Foundation models for structured and time-series data; scientific world models; causal discovery in complex systems; and multimodal scientific data with known structural constraints.</span></div>
    <h3>Selected work</h3>
    <ul class="research-paper-list">
      <li>
        <div class="research-paper__body"><a href="https://doi.org/10.1080/01621459.2024.2335586">CARE: Large Precision Matrix Estimation for Compositional Data <span aria-hidden="true">&nearr;</span></a><p>Reveals a blessing of dimensionality: high-dimensional sparsity restores identifiability and enables optimal network recovery from compositional observations.</p></div>
        <small>JASA, 2025</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://arxiv.org/abs/2110.11562">Temporal Point Process Graphical Models <span aria-hidden="true">&nearr;</span></a><p>Recovers nonlinear temporal dependence structures from high-dimensional, asynchronous streams of events.</p></div>
        <small>Preprint, 2025+</small>
      </li>
      <li>
        <div class="research-paper__body"><a href="https://openreview.net/forum?id=JsPvL6ExK8">Prometheus: Out-of-Distribution Fluid Dynamics Modeling with Disentangled Graph ODE <span aria-hidden="true">&nearr;</span></a><p>Separates invariant physical dynamics from environment-specific factors to improve out-of-distribution modeling of complex fluid systems.</p></div>
        <small>ICML, 2024</small>
      </li>
    </ul>
      </section>
    </details>
  </div>

  <span class="classic-swatch" data-color="ink"></span><span class="classic-swatch" data-color="muted"></span><span class="classic-swatch" data-color="edge"></span><span class="classic-swatch" data-color="accent"></span><span class="classic-swatch" data-color="counterfactual"></span><span class="classic-swatch" data-color="surface"></span>
</div>

<script src="{{ '/assets/js/research-motion.js' | relative_url }}" defer></script>
<script>
(function () {
  var grid = document.querySelector('.research-topic-grid');
  if (!grid) return;

  var topics = Array.prototype.slice.call(grid.querySelectorAll('.research-topic'));

  function syncOpenState() {
    grid.classList.toggle('has-open-topic', topics.some(function (topic) { return topic.open; }));
  }

  topics.forEach(function (topic) {
    var summary = topic.querySelector('.research-topic__summary');
    var back = topic.querySelector('.research-topic__back');

    topic.addEventListener('toggle', function () {
      if (topic.open) {
        topics.forEach(function (other) {
          if (other !== topic) other.open = false;
        });
        grid.classList.add('has-open-topic');
        window.requestAnimationFrame(function () { back.focus({ preventScroll: true }); });
      } else {
        syncOpenState();
      }
    });

    back.addEventListener('click', function () {
      topic.open = false;
      syncOpenState();
      window.requestAnimationFrame(function () { summary.focus({ preventScroll: true }); });
    });
  });

  syncOpenState();
}());
</script>
