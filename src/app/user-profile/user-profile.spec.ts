import { ComponentFixture, TestBed } from '@angular/core/testing';
import { UserProfile } from './user-profile';

describe('User Profile component', () => {
  let component: UserProfile;
  let fixture: ComponentFixture<UserProfile>;

  // Arrange
  beforeEach(async () => {
    await TestBed.configureTestingModule({ 
      imports: [UserProfile] 
    }).compileComponents();

    fixture = TestBed.createComponent(UserProfile);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  describe('Over HTML tests', () => {

    it('should show title variable "Perfil de usuario" in <h1> element', () => {
      // Act
      const h1: HTMLElement = fixture.nativeElement.querySelector('h1.title');

      //Assert
      expect(h1.textContent).toBe('Perfil de usuario');
    });

    it('should NOT show <p id="message"> element when varaible isLoggedIn is false', () => {
      // Act
      const message = fixture.nativeElement.querySelector('#message');

      // Assert
      expect(message).toBeNull();
    });

    it('should SHOW <p id="message"> element when varaible isLoggedIn is true', () => {
      // Arrange
      component.isLoggedIn = true;
      component.username = 'Frederick';
      fixture.detectChanges();

      // Act
      const message: HTMLElement = fixture.nativeElement.querySelector('#message');

      // Assert
      expect(message.textContent).toContain('Frederick');         // Contains username
      expect(message.textContent).toBe(' Bienvenido, Frederick '); // Rendered message
    });

    it('should change "isLoggedIn" variable to true when the button is clicked', () => {

      // Arrange
      const button: HTMLButtonElement = fixture.nativeElement.querySelector('#loginBtn');
      spyOn(component, 'login').and.callThrough();

      // Act
      button.click();
      fixture.detectChanges();

      // Assert
      expect(component.login).toHaveBeenCalled();
      expect(component.isLoggedIn).toBeTrue();
    });

    it('should update the "username" varaible when writting on the <input> element', () => {
      // Arrange
      const input: HTMLInputElement = fixture.nativeElement.querySelector('#nameInput');
      input.value = 'Frederick';

      // Act
      input.dispatchEvent(new Event('input')); // Simulates writting
      fixture.detectChanges();

      // Assert
      expect(component.username).toBe('Frederick');
    });

    it('should render <li> list from all elements in "roles" varaible', () => {
      // Act
      const items = fixture.nativeElement.querySelectorAll('li.item');

      // Assert
      expect(items.length).toBe(3);
      expect(items[0].textContent).toContain('Admin');
      expect(items[1].textContent).toContain('Editor');
      expect(items[2].textContent).toContain('Invitado');
    });
  });

  describe('Over CSS tests', () => {
    it('<h1> element should contain class "title"', () => {
      // Act
      const h1 = fixture.nativeElement.querySelector('h1');
      //Assert
      expect(h1.classList.contains('title')).toBeTrue();
    });

    it('should show a message with green border and 6px padding', () => {
      // Arrange
      component.isLoggedIn = true;
      component.username = 'Santiago';
      fixture.detectChanges();

      // Act
      const message: HTMLElement = fixture.nativeElement.querySelector('#message');
      const styles = getComputedStyle(message);

      // Assert
      expect(styles.borderColor).toBe('rgb(0, 128, 0)');
      expect(styles.padding).toBe('6px');
    });

    it('<li class="item"> elements should have a background color', () => {
      // Arrange
      const items = fixture.nativeElement.querySelectorAll('.item') as NodeListOf<HTMLElement>;

      // Act
      items.forEach((item, index) => {
        const styles = getComputedStyle(item);

        // Assert
        expect(styles.backgroundColor).toBeDefined();
        expect(styles.backgroundColor).toBe('rgb(243, 244, 246)');
      });
    });
  });

});
