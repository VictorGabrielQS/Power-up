import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Field } from "../components/Field";
import { Label } from "../components/Label";
import { Text, Strong, TextLink } from "../components/Text";
import { Checkbox } from "../components/Checkbox";
import { CheckboxField } from "../components/CheckboxField";
import { Heading } from "../components/Heading";
import { Logo } from "../components/Logo";
import { RegisterLayout } from "../components/RegisterLayout";
import { Select } from "../components/Select";
import { Link } from "react-router-dom";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { PasswordInput } from "../components/PassawordInput";
import { Toast } from "../components/Toast";
import api from "../api/api";

export default function Register() {
    const [email, setEmail] = useState("");
    const [name, setName] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [accountType, setAccountType] = useState("");
    const [receiveUpdates, setReceiveUpdates] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const navigate = useNavigate();


    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("auth/register",
                {
                    name,
                    email,
                    phoneNumber,
                    password,
                    confirmPassword,
                    accountType,
                    receiveUpdates
                });

            setSuccess("Conta criada com sucesso! Você pode fazer login.");
            // redirecionar para dashboard
            navigate("/login");
        } catch (err) {
            console.error(err.response?.data || err.message);
            setError("Falha ao criar seu cadastro. Verifique suas credenciais e tente novamente.");
        }
    };


    return (
        <RegisterLayout>
            {error && <Toast message={error} type="error" onClose={() => setError(null)} />}
            {success && <Toast message={success} type="success" onClose={() => setSuccess(null)} />}

            <form className="grid gap-6" onSubmit={handleLogin}>
                <Logo />

                <Heading>Crie Sua Conta</Heading>

                <Field>
                    <Label>E-mail</Label>
                    <Input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Digite seu e-email"
                    />
                </Field>

                <Field>
                    <Label>Nome Completo</Label>
                    <Input
                        type="String"
                        placeholder="Digite seu nome completo"
                        value={name}
                        onChange={(e) => setName(e.target.value)} />
                </Field>

                <Field>
                    <Label>Telefone</Label>
                    <Input
                        type="String"
                        placeholder="Digite seu Telefone"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                </Field>


                <Field>
                    <Label>Senha</Label>
                    <PasswordInput
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Digite sua senha"
                    />
                </Field>

                <Field>
                    <Label>Confirmar senha</Label>
                    <PasswordInput
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="Digite sua senha novamente"
                    />
                </Field>

                <Field>
                    <Label>Tipo de Conta</Label>
                    <Select value={accountType} onChange={(e) => setAccountType(e.target.value)}>
                        <option className="bg-white text-zinc-900 dark:bg-zinc-800 dark:text-white" value="">
                            Selecione...
                        </option>
                        <option className="bg-white text-zinc-900 dark:bg-zinc-800 dark:text-white" value="personal">
                            Personal
                        </option>
                        <option className="bg-white text-zinc-900 dark:bg-zinc-800 dark:text-white" value="aluno">
                            Aluno
                        </option>
                    </Select>

                </Field>



                <div className="flex justify-between items-center">
                    <CheckboxField>
                        <Checkbox
                            checked={receiveUpdates}
                            onChange={(e) => setReceiveUpdates(e.target.checked)}
                        />
                        <Label>Receber e-mails com atualizações e novidades.</Label>
                    </CheckboxField>
                </div>



                <Button type="submit">Criar uma conta</Button>

                <Text>
                    Já tem uma conta?{" "}
                    <TextLink as={Link} to="/">
                        <Strong>Iniciar sessão</Strong>
                    </TextLink>
                </Text>

            </form>
        </RegisterLayout>
    );
}
