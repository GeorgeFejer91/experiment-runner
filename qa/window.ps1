param([int]$Target)
$ErrorActionPreference='Stop'
if($env:RUNNER_ENVIRONMENT -ne 'github-hosted'){throw 'Only run on disposable CI hosts'}
Add-Type -AssemblyName UIAutomationClient
Add-Type -AssemblyName UIAutomationTypes
$p=Get-Process -Id $Target
if ($p.Name -notin 'vlc-experiment','affect-runner'){throw 'Unexpected application'}
for($i=0;$i -lt 100 -and !$p.MainWindowHandle;$i++){Start-Sleep -Milliseconds 150;$p.Refresh()}
$win=[Windows.Automation.AutomationElement]::FromHandle($p.MainWindowHandle)
function Get-RunnerNode($key) {
    $name=$key.StartsWith('=')
    $prop=if($name){[Windows.Automation.AutomationElement]::NameProperty}else{[Windows.Automation.AutomationElement]::AutomationIdProperty}
    $cond=[Windows.Automation.PropertyCondition]::new($prop,$key.TrimStart('='))
    $win.FindFirst([Windows.Automation.TreeScope]::Descendants,$cond)
}
function Show-RunnerView {
    $win.FindAll([Windows.Automation.TreeScope]::Descendants,[Windows.Automation.Condition]::TrueCondition) | ForEach-Object {
        $el=$_.Current
        if($el.Name -or $el.AutomationId){ "$($el.AutomationId) $($el.Name) $($el.IsEnabled)" }
    }| Select-Object -Last 46 | Write-Host
}
function Wait-RunnerControl($key,$seconds=20){
    $until=(Get-Date).AddSeconds($seconds)
    do{
        $node=Get-RunnerNode $key
        if($node -and $node.Current.IsEnabled){return $node}
        Start-Sleep -Milliseconds 180
    }while((Get-Date) -lt $until)
    throw "Unavailable control $key"
}
function Invoke-RunnerClick($key){
    $node=Wait-RunnerControl $key
    Write-Host "Invoke $key $($node.Current.Name)"
    $node.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
    Start-Sleep -Milliseconds 350
}
function Close-RunnerDialog {
    $close=$win.FindAll([Windows.Automation.TreeScope]::Descendants,[Windows.Automation.Condition]::TrueCondition)|Where-Object {$_.Current.ControlType.ProgrammaticName -eq 'ControlType.Button' -and $_.Current.Name -match '^(Done|Close|Return to experiment)}|Select-Object -First 1
    if(!$close){throw 'Close button missing'}
    $close.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
    Start-Sleep -Milliseconds 350
}
try{
    $variant=Wait-RunnerControl 'runner-variant-button'
    if($variant.Current.Name -notmatch 'Repeated and interval edges'){throw 'Wrong selection'}
    Write-Host $variant.Current.Name
    Invoke-RunnerClick 'runner-settings'
    Invoke-RunnerClick 'runner-record-start'
    $null=Wait-RunnerControl 'runner-record-stop'
    Close-RunnerDialog
    Invoke-RunnerClick 'runner-launch'
    Invoke-RunnerClick '=Study languages'
    Invoke-RunnerClick '=en'
    $null=Wait-RunnerControl 'runner-preparation-settings' 60
    Start-Sleep 2
    Show-RunnerView
    Invoke-RunnerClick 'runner-preparation-settings'
    Invoke-RunnerClick 'runner-test'
    & "$PSScriptRoot/key.ps1" -Target $Target -Keys '38,39,40,37'
    Start-Sleep 1
    Show-RunnerView
    Close-RunnerDialog
    Invoke-RunnerClick 'runner-prepare'
    $until=(Get-Date).AddSeconds(90)
    $forms=0;$paused=$false;$lastTap=(Get-Date).AddSeconds(-15);$last=''
    while((Get-Date) -lt $until){
        $elements=$win.FindAll([Windows.Automation.TreeScope]::Descendants,[Windows.Automation.Condition]::TrueCondition)
        $labels=@($elements|ForEach-Object {$_.Current.Name}|Where-Object {$_})
        $view=($labels -join ' | ')
        if($view -ne $last){Write-Host $view.Substring(0,[Math]::Min(390,$view.Length));$last=$view}
        if($view -match 'Run complete|attempt completed|experiment complete|Session complete|Thank you|Experiment finished' -or ($forms -ge 3 -and (Get-RunnerNode 'runner-launch'))){break}
        if($view -match 'Fictitious survey|Provide details|Details angeben'){
            $button=$elements | Where-Object {$_.Current.ControlType.ProgrammaticName -eq 'ControlType.Button' -and $_.Current.Name -match '^(Complete|Finish|Next|Done|Submit)$'}| Select-Object -First 1
            if($button){
                $button.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
                $forms++;Start-Sleep -Milliseconds 650;continue
            }
        }
        if(($view -match 'Recipe feedback|Video') -and ((Get-Date)-$lastTap).TotalSeconds -gt 1.8){
            & "$PSScriptRoot/key.ps1" -Target $Target -Keys '39'
            $lastTap=Get-Date
            if(!$paused){
                Invoke-RunnerClick 'runner-session-menu'
                Invoke-RunnerClick 'runner-pause'
                Start-Sleep -Milliseconds 500
                Invoke-RunnerClick 'runner-pause'
                Close-RunnerDialog
                $paused=$true
            }
        }
        Start-Sleep -Milliseconds 155
    }
    Write-Host "Answered $forms forms, pause and resume $paused"
    if(!$paused -or $forms -lt 3){throw 'Missing playback or forms'}
    Start-Sleep 2
    if(Get-RunnerNode 'runner-settings'){
        Invoke-RunnerClick 'runner-settings'
        $stop=Get-RunnerNode 'runner-record-stop'
        if($stop -and $stop.Current.IsEnabled){Invoke-RunnerClick 'runner-record-stop'}
        Close-RunnerDialog
    }
    Start-Sleep 2
}catch{Show-RunnerView;throw}}|Select-Object -First 1
    if(!$close){throw 'Close button missing'}
    $close.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
    Start-Sleep -Milliseconds 350
}
try{
    $variant=Wait-RunnerControl 'runner-variant-button'
    if($variant.Current.Name -notmatch 'Repeated and interval edges'){throw 'Wrong selection'}
    Write-Host $variant.Current.Name
    Invoke-RunnerClick 'runner-settings'
    Invoke-RunnerClick 'runner-record-start'
    $null=Wait-RunnerControl 'runner-record-stop'
    Close-RunnerDialog
    Invoke-RunnerClick 'runner-launch'
    Invoke-RunnerClick '=Study languages'
    Invoke-RunnerClick '=en'
    $null=Wait-RunnerControl 'runner-preparation-settings' 60
    Start-Sleep 2
    Show-RunnerView
    Invoke-RunnerClick 'runner-preparation-settings'
    Invoke-RunnerClick 'runner-test'
    & "$PSScriptRoot/key.ps1" -Target $Target -Keys '38,39,40,37'
    Start-Sleep 1
    Show-RunnerView
    Close-RunnerDialog
    Invoke-RunnerClick 'runner-prepare'
    $until=(Get-Date).AddSeconds(90)
    $forms=0;$paused=$false;$lastTap=(Get-Date).AddSeconds(-15);$last=''
    while((Get-Date) -lt $until){
        $elements=$win.FindAll([Windows.Automation.TreeScope]::Descendants,[Windows.Automation.Condition]::TrueCondition)
        $labels=@($elements|ForEach-Object {$_.Current.Name}|Where-Object {$_})
        $view=($labels -join ' | ')
        if($view -ne $last){Write-Host $view.Substring(0,[Math]::Min(390,$view.Length));$last=$view}
        if($view -match 'attempt completed|experiment complete|Session complete|Thank you|Experiment finished' -or ($forms -ge 3 -and (Get-RunnerNode 'runner-launch'))){break}
        if($view -match 'Fictitious survey|Provide details|Details angeben'){
            $button=$elements | Where-Object {$_.Current.ControlType.ProgrammaticName -eq 'ControlType.Button' -and $_.Current.Name -match '^(Complete|Finish|Next|Done|Submit)$'}| Select-Object -First 1
            if($button){
                $button.GetCurrentPattern([Windows.Automation.InvokePattern]::Pattern).Invoke()
                $forms++;Start-Sleep -Milliseconds 650;continue
            }
        }
        if(($view -match 'Recipe feedback|Video') -and ((Get-Date)-$lastTap).TotalSeconds -gt 1.8){
            & "$PSScriptRoot/key.ps1" -Target $Target -Keys '39'
            $lastTap=Get-Date
            if(!$paused){
                Invoke-RunnerClick 'runner-session-menu'
                Invoke-RunnerClick 'runner-pause'
                Start-Sleep -Milliseconds 500
                Invoke-RunnerClick 'runner-pause'
                Close-RunnerDialog
                $paused=$true
            }
        }
        Start-Sleep -Milliseconds 155
    }
    Write-Host "Answered $forms forms, pause and resume $paused"
    if(!$paused -or $forms -lt 3){throw 'Missing playback or forms'}
    Start-Sleep 2
    if(Get-RunnerNode 'runner-settings'){
        Invoke-RunnerClick 'runner-settings'
        $stop=Get-RunnerNode 'runner-record-stop'
        if($stop -and $stop.Current.IsEnabled){Invoke-RunnerClick 'runner-record-stop'}
        Close-RunnerDialog
    }
    Start-Sleep 2
}catch{Show-RunnerView;throw}
