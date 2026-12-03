<?php
// Shared helpers and component asset registry. Paths are relative to this project.
$componentScripts = [];
$pageScripts = $pageScripts ?? [];

function e($value)
{
    return htmlspecialchars((string) $value, ENT_QUOTES, 'UTF-8');
}

function component($name, $options = [])
{
    $allowed = ['header', 'footer', 'cta', 'whatsapp', 'contact-form', 'process', 'cta-terminal', 'cta-blanks'];
    if (!in_array($name, $allowed, true)) {
        throw new InvalidArgumentException('Unknown component');
    }
    require __DIR__ . '/../components/' . $name . '.php';
}

function component_script($path)
{
    global $componentScripts;
    $componentScripts[$path] = $path;
}

// Styles requested by an optional variant are emitted once when it is included.
function component_style($href)
{
    static $loaded = [];
    if (isset($loaded[$href])) { return; }
    $loaded[$href] = true;
    echo '<link rel="stylesheet" href="' . e($href) . '">' . PHP_EOL;
}
