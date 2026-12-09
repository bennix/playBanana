// Each pair also recognizes text that was rendered before a language change.
const pairs = `Generate missing maps|一键补全贴图
Redraw selected objects|重绘选中物体
Objects to edit|要修改的物体
Check objects below, or Shift-click objects in the scene.|勾选物体编号，或按住 Shift 在场景中点选多个物体。
Theme|主题
Dark theme|深色
Light theme|浅色
Image studio|AI 图像工作室
Objects|分离物体
Object|物体
Transform|变换
Move|平移
Scale|缩放
Click an object to select it. Shift-click to add or remove objects. Drag a handle to edit the active object.|单击选择物体，按住 Shift 点选可追加或移除物体。拖动控制柄可编辑当前活动物体。
Open Image studio to render the current view or start from a prompt. Click a local asset to inspect or reuse it.|在「AI 图像工作室」中重绘当前视图，或从提示词生成新图。点击本地资产可查看或再次使用。
Source|生成来源
Current 3D view|重绘当前三维视图
Generate from prompt|从提示词生成
Instructions|描述你想生成的画面
Add reference images or paste them here.|可添加参考图，也可在此粘贴剪贴板图片。
Add references|添加参考图
Generate image|生成图像
Local assets|本地资产
Image preview|图像预览
Fit|适合窗口
Save PNG|保存 PNG
Copy image|复制图像
Use as reference|用作参考图
Use as scene image|用作场景原图
AI render current view|AI 重绘当前视图
Added to local assets.|已加入本地资产。
Generating…|正在生成…
Enter a prompt.|请输入画面描述。
Copied.|已复制。
Map to 3D|图像转 3D
Map → 3D|图像 → 3D
Drop a picture and its Nano Banana 3 maps anywhere. They are sorted automatically. Add the emptied background and its depth to fill the holes behind objects.|拖入图片和对应的 Nano Banana 3 贴图即可自动分类。添加移除前景后的背景图及其深度图，可填补物体后方的空缺。
Samples|示例
Maps|贴图
View|视图
Color|原图
Depth|深度
Normals|法线
Segments|分割
Background|背景
Background depth|背景深度
Drop or click|拖入或点击
Remove|移除
Surface|表面
Points|点云
Detail|精细度
Low|低
Medium|中
High|高
Very high|很高
Ultra|超高
Point size|点大小
Show segmented objects only|仅显示已分割物体
Show foreground objects|显示前景物体
Sway camera|镜头轻摆
Geometry|几何
Depth encoding|深度编码
Auto|自动
Rainbow, metric (NB3)|彩虹色，公制（NB3）
Gray, white = near|灰度，白色为近
Gray, white = far|灰度，白色为远
Correct depth offset with normals|用法线校正深度偏移
Gray depth range|灰度深度范围
Gray depth curve|灰度深度曲线
Logarithmic|对数
Linear|线性
Field of view|视野角
Edge cut|边缘切分
Refine with normals|法线细化
Smoothing|平滑
Sky|天空
Far backdrop|远景背景
Hide|隐藏
Light|灯光
Relight|重新打光
Shadows|阴影
Specular|镜面高光
Sun strength|日照强度
Sun angle|日照角度
+ Add light|＋ 添加灯光
Click a light in the view to select it, then drag its arrows to move it along an axis, the small squares to slide it on a plane, or the centre to move it freely.|点击场景中的灯光，拖动箭头沿轴移动，拖动小方块在平面上移动，或拖动中心自由移动。
Colour|颜色
Strength|强度
Delete light|删除灯光
Play|互动
Basketballs · B|篮球 · B
Glow balls · G|发光球 · G
Paintballs · P|彩弹 · P
Flashlight · F|手电筒 · F
Darken room|调暗场景
Clear balls|清除球体
Clear paint|清除颜料
Press the key to throw one where the pointer is aiming, or pick a button and click in the scene.|按快捷键向指针位置投掷，也可选择球类后点击场景。
Click or hold in the scene to throw. Esc to stop.|点击或按住鼠标投掷，按 Esc 停止。
Reset view|重置视角
Export GLB|导出 GLB
Exporting…|正在导出…
Drag to orbit · right-drag or two fingers to pan · scroll to zoom · W A S D Q E to fly · B ball · G glow ball · P paintball · F flashlight|拖动旋转 · 右键拖动或双指平移 · 滚轮缩放 · W A S D Q E 飞行 · B 篮球 · G 发光球 · P 彩弹 · F 手电筒
Drop images here, or pick a sample|将图片拖到此处，或选择示例
Drop to load|松开以加载
Kyoto alley|京都小巷
Library|图书馆
Greenhouse|温室
Spaceship|太空船
Souk|集市
Attic studio|阁楼工作室
Ice cave|冰洞
Wine cellar|酒窖
Yurt|蒙古包
Observatory|天文台
Round cottage|圆形小屋
Basketball room|篮球室
Settings|设置
ZenMux settings|ZenMux 设置
Model · google/gemini-nano-banana-3|模型 · google/gemini-nano-banana-3
Save on this device|保存到本机
Need an API key? Use the ZenMux invitation link|没有 API Key？使用 ZenMux 邀请链接
Close|关闭
Generate depth with ZenMux|用 ZenMux 生成深度图
Your key is saved on this device. Enter a new key to replace it.|已在本机保存，可输入新密钥替换。
Your key will be encrypted on this device.|密钥将加密保存在本机。
Saved for future sessions.|已保存，下次启动会自动使用。
First add a picture to the Color slot.|请先在 Color 槽位添加图片。
ZenMux is generating the depth map…|ZenMux 正在生成深度图…
Depth map applied.|深度图已应用。
The source image changed. The result was discarded.|原图已更换，本次结果未应用。
Guide|使用引导
Quick start|快速上手
Choose a sample to explore a ready-made scene. Drag to orbit and scroll to zoom.|点击示例即可体验现成的场景。拖动鼠标旋转视角，滚动滚轮缩放。
To start your own scene, drop a picture into Color. Supply its matching depth map or generate one with ZenMux. Remove any maps left from another scene.|要使用自己的图片，请将它拖入「原图」槽位，添加配套深度图或用 ZenMux 生成。点击槽位上的 × 可移除其他场景留下的贴图。
For AI depth, open Settings and save your ZenMux API key. Use the invitation link there if you need an account.|需要 AI 生成深度图时，打开「设置」保存 ZenMux API Key。还没有账号可以使用设置里的邀请链接。
Choose Generate depth with ZenMux to send the color image. The returned map rebuilds the scene automatically.|点击「用 ZenMux 生成深度图」会发送原图，收到深度图后自动重建场景。
Try lighting or throw a ball with B. Choose Export GLB to save the visible surface.|试着调整灯光，或按 B 向指针位置投篮球。点击「导出 GLB」可保存当前可见的表面。
Start exploring|开始体验`.split('\n').map(line => line.split('|'));

const words = new Map(pairs.flatMap(pair => pair.map(word => [word, pair])));
let language = localStorage.getItem('language') || 'zh';
function translate(value) {
  const pair = words.get(value.trim());
  return pair ? value.replace(value.trim(), pair[Number(language === 'zh')]) : value;
}
function render(node) {
  if (node.nodeType === Node.TEXT_NODE) {
    const value = translate(node.data);
    if (value !== node.data) node.data = value;
    return;
  }
  if (node.nodeType !== Node.ELEMENT_NODE || node.matches('script,style')) return;
  for (const attr of ['title', 'aria-label']) {
    if (node.hasAttribute(attr)) node.setAttribute(attr, translate(node.getAttribute(attr)));
  }
  node.childNodes.forEach(render);
}
function applyLanguage() {
  document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
  document.querySelectorAll('.language').forEach(el => { el.value = language; });
  render(document.documentElement);
  window.dispatchEvent(new Event('languagechange'));
}
document.querySelectorAll('.language').forEach(el => el.onchange = () => {
  language = el.value;
  localStorage.setItem('language', language);
  applyLanguage();
});
new MutationObserver(records => {
  for (const record of records) record.addedNodes.forEach(render);
}).observe(document.body, { childList: true, subtree: true });
applyLanguage();
const guide = document.getElementById('guide');
document.getElementById('help').onclick = () => guide.showModal();
guide.onclose = () => localStorage.setItem('guideSeen', '1');
if (!localStorage.getItem('guideSeen')) guide.showModal();
export const localized = (en, zh) => language === 'zh' ? zh : en;

const theme = document.getElementById('theme');
theme.value = document.documentElement.dataset.theme;
theme.onchange = () => {
  document.documentElement.dataset.theme = theme.value;
  localStorage.setItem('theme', theme.value);
};
