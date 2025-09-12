"use client"
import { LoginForm } from "@/type";
import { Button, Form, FormInstance, Input, Message, Spin } from "@arco-design/web-react";
import FormItem from "@arco-design/web-react/es/Form/form-item";
import { useRef, useState } from "react";
import useSWRMutation from 'swr/mutation';
import { useCookies } from "react-cookie";
import { useRouter } from 'next/navigation';
import { PostFetcher } from "@/utils/fetcher";


export default function Login() {
    const formRef = useRef<FormInstance>(null);
    const [loading, setLoading] = useState(false);
    const { trigger, isMutating } = useSWRMutation(
        '/api/login',
        PostFetcher
    );
    const [cookies, setCookie] = useCookies(['authToken'])
    const router = useRouter();
    const handleSubmit = async (values:LoginForm) => {
        if (formRef.current) {
            try {
                await formRef.current.validate();
                setLoading(true)
                const dd = await trigger({
                    ...values
                });
                if (dd.length > 0) {
                    const user = dd[0]
                    setCookie('authToken', user, {
                        path: '/',
                        maxAge: 3600 // 1小时过期
                    })
                    router.replace("/")
                    router.refresh()
                } else {
                    alert("用户名或密码不正确")
                }
                setLoading(false)
            } catch (_) {
                console.log(formRef.current.getFieldsError());
            }
        }
    }
    return <>
        <Spin
            loading={loading}
            tip="登录中..."
            style={{ display: 'block', marginTop: 8, }}
        >
            <div className="flex flex-1 justify-center" >

                <Form onSubmit={handleSubmit} style={{ width: 400, marginTop: 260 }} autoComplete='off' ref={formRef}>
                    <FormItem label='用户名' field='userName' rules={[{ required: true, message: '用户名不能为空' }]}>
                        <Input placeholder='请输入用户名-guokai' />
                    </FormItem>
                    <FormItem label='密码' field='userPwd' rules={[{ required: true, message: '密码不能为空' }]}>
                        <Input placeholder='请输入密码-123456' type="password" />
                    </FormItem>
                    <FormItem wrapperCol={{ offset: 5 }}>
                        <Button type='primary' htmlType='submit'>登录</Button>
                    </FormItem>
                </Form>

            </div>
        </Spin>
    </>
}