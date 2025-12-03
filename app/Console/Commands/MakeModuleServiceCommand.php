<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class MakeModuleServiceCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'module:make-service {module} {name}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a Service Contract interface inside a specific module';

    /**
     * Execute the console command.
     */
    public function handle()
    {
        $module = $this->argument('module');
        $name   = $this->argument('name');

        $modulePath = base_path("Modules/{$module}");

        if (!File::exists($modulePath)) {
            $this->error("Module '{$module}' does not exist.");
            return;
        }

        $servicePath = "{$modulePath}/Contracts/Services";
        File::ensureDirectoryExists($servicePath);

        $filePath = "{$servicePath}/{$name}.php";

        if (File::exists($filePath)) {
            $this->error("Service interface already exists!");
            return;
        }

        File::put($filePath, $this->getStub($module, $name));

        $this->info("Service contract {$name} created successfully inside {$module} module.");
    }

    private function getStub($module, $name)
    {
        return <<<PHP
        <?php

        namespace Modules\\$module\\Contracts\\Services;

        interface $name
        {
            //
        }
        PHP;
    }
}
