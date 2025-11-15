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

export default function Register() {
    return (
        <RegisterLayout>
            <form className="grid gap-6">
                <Logo />

                <Heading>Crie Sua Conta</Heading>

                <Field>
                    <Label>E-mail</Label>
                    <Input type="email" />
                </Field>

                <Field>
                    <Label>Nome Completo</Label>
                    <Input type="email" />
                </Field>

                <Field>
                    <Label>Telefone</Label>
                    <Input type="String" />
                </Field>


                <Field>
                    <Label>Senha</Label>
                    <Input type="password" />
                </Field>

                <Field>
                    <Label>Confirmar Senha</Label>
                    <Input type="password" />
                </Field>


                <Field>
                    <Label>Tipo de Conta</Label>
                    <Select>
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
                        <Checkbox />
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
