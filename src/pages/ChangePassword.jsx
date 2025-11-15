import { Input } from "../components/Input";
import { Button } from "../components/Button";
import { Field } from "../components/Field";
import { Label } from "../components/Label";
import { Text, Strong, TextLink } from "../components/Text";
import { Heading } from "../components/Heading";
import { Logo } from "../components/Logo";
import { RegisterLayout } from "../components/RegisterLayout";

export default function ChangePassword() {
    return (
        <RegisterLayout>
            <form className="grid gap-6">
                <Logo />

                <Heading>Troca de senha</Heading>

                <Text>
                    Insira sua nova senha para ser trocada pela anterior.
                </Text>

                <Field>
                    <Label>Senha</Label>
                    <Input type="password" />
                </Field>

                <Field>
                    <Label>Confirmar Senha</Label>
                    <Input type="password" />
                </Field>


                <Button type="submit">Redefinir senha</Button>

           
            </form>
        </RegisterLayout>
    );
}
