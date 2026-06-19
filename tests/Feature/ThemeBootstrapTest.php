<?php

namespace Tests\Feature;

use Tests\TestCase;

class ThemeBootstrapTest extends TestCase
{
    public function test_login_screen_includes_theme_bootstrap_script(): void
    {
        $response = $this->get(route('login'));

        $response->assertOk();
        $response->assertSee('window.localStorage.getItem', false);
        $response->assertSee("root.dataset.theme = preferredTheme", false);
        $response->assertSee("root.classList.toggle('dark', resolvedTheme === 'dark')", false);
    }
}
