import { ArticleForm, LoginForm } from "@/type";
import { supabase } from "@/utils/supabase";
// 登录
export async function Login(params: LoginForm) {
  const { data } = await supabase
    .from("users")
    .select("id,user_name,real_name")
    .eq("user_password", params.userPwd)
    .eq("user_name", params.userName);
  return data;
}
// 获取文章
export async function getArticles(page: number) {
  const { data, count } = await supabase
    .from("articles")
    .select("id, title, content, author, category, created_at", {
      count: "exact",
    })
    .range((page - 1) * 3, page * 3 - 1)
    .order("created_at", { ascending: false });
  return { data, count };
}

// 创建文章
export async function createArticle(articleData: ArticleForm) {
  if (articleData.id) {
    const { data, error } = await supabase
      .from("articles")
      .update(articleData)
      .eq("id", articleData.id)
      .select();
    return data;
  } else {
    const { data, error } = await supabase.from("articles").insert([
      {
        ...articleData,
      },
    ]);
    return data;
  }
}
// 获取单个文章
export async function getArticleById(id: string) {
  const { data } = await supabase.from("articles").select().eq("id", id);
  return data;
}
// 删除文字
export async function delArticle(id: string) {
  const { data, error } = await supabase.from("articles").delete().eq("id", id);
  return data;
}
