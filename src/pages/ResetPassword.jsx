import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Field } from "../components/Field";
import { Label } from "../components/Label";
import { Text, Strong, TextLink } from "../components/Text";
import { Heading } from "../components/Heading";
import { Logo } from "../components/Logo";
import { RegisterLayout } from "../components/RegisterLayout";
import { Link } from "react-router-dom";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!email.trim()) return;

    // Simulação de envio do e-mail
    console.log("📨 Enviando link de redefinição para:", email);

    // Libera a rota do sucesso
    sessionStorage.setItem("canAccessResetSuccess", "true");

    // Navega passando o email
    navigate("/reset-password-success", {
      state: { email },
    });
  }

  return (
    <RegisterLayout>
      <form onSubmit={handleSubmit} className="grid gap-6">
        <Logo />

        <Heading>Redefina sua senha</Heading>

        <Text>
          Insira seu e-mail e enviaremos um link para redefinir sua senha.
        </Text>

        <Field>
          <Label>E-mail</Label>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </Field>

        <Button type="submit">Redefinir senha</Button>

        <Text>
          Não tem uma conta?{" "}
          <TextLink as={Link} to="/register">
            <Strong>Cadastre-se</Strong>
          </TextLink>
        </Text>
      </form>
    </RegisterLayout>
  );
}
