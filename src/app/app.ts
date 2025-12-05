import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Calculator } from './calculator';
import { UserProfile } from './user-profile/user-profile';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UserProfile],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  protected title = 'lab-unit';

  ngOnInit(): void {
    /* PRUEBAS MANUALES */
    // let calculator = new Calculator();
    // let result = calculator.multiply(4, 3);
    // console.log(result === 12);
    // console.log(result !== 16);

    // let result2 = calculator.divide(15, 5);
    // console.log(result2 === 3);
    // console.log(result2 !== 4);

    // // Regla me dice que cuando divido para cero debo retornnar null
    // let result3 = calculator.divide(60, 0);
    // console.log(result3 === null);
  }
}
