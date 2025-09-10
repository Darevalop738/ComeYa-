// Aquí defines los casos de uso
import { User } from '../domain/User';

export class CreateUser {
  execute(name: string): User {
    // Aquí iría la lógica de negocio real
    return new User(Date.now().toString(), name);
  }
}
