<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\File;

class MakeModuleRepositoryCommand extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'module:make-repo {module} {name}';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Create a Repository Contract interface inside a specific module';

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

        $repoPath = "{$modulePath}/Contracts/Repositories";
        File::ensureDirectoryExists($repoPath);

        $filePath = "{$repoPath}/{$name}.php";

        if (File::exists($filePath)) {
            $this->error("Repository interface already exists!");
            return;
        }

        File::put($filePath, $this->getStub($module, $name));

        $this->info("Repository contract {$name} created successfully inside {$module} module.");
    }

    private function getStub($module, $name)
    {
        return <<<PHP
        <?php

        namespace Modules\\$module\\Contracts\\Repositories;

        interface $name
        {
            //
        }
        PHP;
    }
}
