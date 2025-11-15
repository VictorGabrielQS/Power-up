import { AuthLayout } from "../components/AuthLayout";
import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Field } from "../components/Field";
import { Label } from "../components/Label";
import { Text, Strong, TextLink } from "../components/Text";
import { Checkbox} from "../components/Checkbox";
import { CheckboxField } from "../components/CheckboxField";
import { Heading } from "../components/Heading";
import { Logo } from "../components/Logo";
import { Link } from "react-router-dom";


export default function Login() {
  return (
    <AuthLayout>
      <form className="grid gap-6">
        <Logo />

        <Heading>Faça login na sua conta</Heading>

        <Field>
          <Label>E-mail</Label>
          <Input type="email" />
        </Field>

        <Field>
          <Label>Senha</Label>
          <Input type="password" />
        </Field>

        <div className="flex justify-between items-center">
          <CheckboxField>
            <Checkbox  />
            <Label>Lembrar de mim</Label>
          </CheckboxField>

          <Text>
            <TextLink as={Link} to="/reset-password"> <Strong>Esqueceu a senha?</Strong> </TextLink>
          </Text>
        </div>

        <Button type="submit">Entrar</Button>

         <Text>
          Não tem uma conta?{" "}
          <TextLink as={Link} to="/register">
            <Strong>Cadastre-se</Strong>
          </TextLink>
        </Text>
      </form>
    </AuthLayout>
  );
}
