import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";

@Component({
    selector: 'app-home', 
    standalone: true, 
    imports: [CommonModule], 
    template: `
        <h1>Framework: {{ appName }}</h1>
        <p>Welcome to Angular v{{ version }}</p>
    `, 
    styles: [`
    `]
}) 
export class HomeComponent {
    appName = 'Angular'; 
    version = 20;
}