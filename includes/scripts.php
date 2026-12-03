<script src="js/bootstrap.bundle.min.js"></script>
<script src="js/posts.js"></script>
<script src="js/common.js"></script>
<?php foreach (array_unique(array_merge(array_values($componentScripts), $pageScripts)) as $script):
?>
<script src="<?= e($script) ?>"></script>
<?php endforeach; ?>
<script src="js/lenis.min.js"></script>
<script src="js/fx.js"></script>
<script src="js/motion.js"></script>
<script src="js/ambient-neon.js"></script>
