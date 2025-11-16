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
import api from "../api/api";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PasswordInput } from "../components/PassawordInput";
import { Toast } from "../components/Toast";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await api.post("auth/login", 
        { 
          email, 
          password, 
          rememberMe
         });

      // redirecionar para dashboard
      navigate("/dashboard");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError("Falha ao fazer login. Verifique suas credenciais e tente novamente.");
    }
  };


  return (
    <AuthLayout>
      <form className="grid gap-6" onSubmit={handleLogin} >
        <Logo />

        <Heading>Faça login na sua conta</Heading>

        <Field>
          <Label>E-mail</Label>
          <Input 
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Digite seu e-mail"
          />
        </Field>

        <Field>
          <Label>Senha</Label>
          <PasswordInput 
          value={password}
          onChange = {(e) => setPassword(e.target.value)}
          placeholder="Digite sua senha"
          />
        </Field>

        <div className="flex justify-between items-center">
          <CheckboxField>
            <Checkbox
            checked = {rememberMe}
            onChange = {(e) => setRememberMe(e.target.checked)}
            />
            <Label>Lembrar de mim</Label>
          </CheckboxField>

          <Text>
            <TextLink as={Link} to="/reset-password"> 
            <Strong>Esqueceu a senha?</Strong> </TextLink>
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

      {error && <Toast message={error} onClose={() => setError(null)}/>}
    </AuthLayout>
  );
}
