export class GreetUseCase {
	execute(name: string) {
    return {
      message: `Olá, ${name}!`,
    };
  }
}