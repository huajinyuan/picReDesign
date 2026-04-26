export interface PromptEntry {
  id: string;
  category: string;
  subcategory: string;
  text: string;
  textZh: string;
  tags: string[];
  style: "scene" | "pose" | "lighting" | "composition" | "posture" | "product" | "character" | "effect" | "general";
  hasImages?: boolean;
  imgCount?: number;
  author?: string;
}

import knowledgeBaseData from "./prompts-data.json";

const _CURATED_LIBRARY: PromptEntry[] = [
  // ============================================================
  // 一）分镜 / 角色一致性（Storyboard）
  // ============================================================
  {
    id: "lib_001",
    category: "分镜/角色一致性",
    subcategory: "手办",
    text: "Turn the uploaded portrait into a collectible **character figure**. Place a branded box behind it (box shows the character image), a computer screen on the side showing a Blender modeling viewport, and a round plastic base under the figure. **PVC look**, indoor studio, **realistic lighting, film tone**, keep face identity.",
    textZh: "将上传的肖像转为收藏级手办，带品牌包装盒和Blender建模屏幕",
    tags: ["手办", "角色", "收藏品", "3D", "Blender"],
    style: "character",
  },
  {
    id: "lib_002",
    category: "分镜/角色一致性",
    subcategory: "地铁站",
    text: "Keep the same character. Scene 1: **subway platform**, cool blue ambience, rim light from behind; camera at chest height, medium shot.",
    textZh: "同一角色，地铁站场景，冷蓝氛围光，轮廓光从后方打来",
    tags: ["地铁", "蓝色调", "轮廓光", "中景", "角色一致性"],
    style: "scene",
  },
  {
    id: "lib_003",
    category: "分镜/角色一致性",
    subcategory: "咖啡厅",
    text: "Same character, **coffee shop close-up**, shallow depth-of-field (bokeh), warm golden hour light, hands holding a paper cup with subtle steam, keep identity and hairstyle.",
    textZh: "同一角色，咖啡厅特写，浅景深虚化，暖色调黄金时段光线",
    tags: ["咖啡厅", "虚化", "暖光", "特写", "蒸汽"],
    style: "scene",
  },
  {
    id: "lib_004",
    category: "分镜/角色一致性",
    subcategory: "办公室夜景",
    text: "Same character, **office night scene**, glass reflections, city lights bokeh, three-point lighting, medium-wide.",
    textZh: "同一角色，办公室夜景，玻璃反射，城市灯光虚化，三点布光",
    tags: ["办公室", "夜景", "玻璃反射", "虚化", "三点布光"],
    style: "scene",
  },
  {
    id: "lib_005",
    category: "分镜/角色一致性",
    subcategory: "仓库光影",
    text: "Same character, warehouse with volumetric light rays through windows; dust motes, slightly desaturated cinematic look.",
    textZh: "同一角色，仓库场景，体积光线穿过窗户，漂浮尘埃微粒",
    tags: ["仓库", "体积光", "尘埃", "电影感", "低饱和"],
    style: "scene",
  },
  {
    id: "lib_006",
    category: "分镜/角色一致性",
    subcategory: "分镜脚本",
    text: "Storyboard 6 frames: hero intro, establishing shot, close-up on hands, over-the-shoulder UI shot, product hero, end card. Keep character identity across frames, consistent wardrobe.",
    textZh: "6帧分镜脚本：主角亮相、全景、手部特写、过肩UI镜头、产品英雄镜头、结束卡",
    tags: ["分镜", "多帧", "角色一致性", "故事板", "产品"],
    style: "composition",
  },
  {
    id: "lib_007",
    category: "分镜/角色一致性",
    subcategory: "动态行走",
    text: "Turn pose to a walking forward action, slight motion blur on legs, maintain facial details.",
    textZh: "转为向前行走的动态姿势，腿部轻微运动模糊，保持面部细节",
    tags: ["行走", "动态", "运动模糊", "姿势"],
    style: "pose",
  },
  {
    id: "lib_008",
    category: "分镜/角色一致性",
    subcategory: "雨街",
    text: "Same character in **rainy street**, wet asphalt reflections, neon signs; keep eye color and freckles.",
    textZh: "同一角色，雨中街道，湿润沥青路面反射，霓虹灯牌",
    tags: ["雨天", "反射", "霓虹", "街道", "湿润"],
    style: "scene",
  },
  {
    id: "lib_009",
    category: "分镜/角色一致性",
    subcategory: "影棚白底",
    text: "Same character, studio packshot background in neutral gray; soft top light, fill card from camera left; expressions neutral.",
    textZh: "同一角色，影棚中性灰背景，柔光顶灯，左侧补光板",
    tags: ["影棚", "白底", "顶光", "补光", "中性表情"],
    style: "scene",
  },
  {
    id: "lib_010",
    category: "分镜/角色一致性",
    subcategory: "开箱脚本",
    text: "Generate a shot list of 8 frames for an unboxing: box on table → hands open → figure removed → detail close-ups → turntable shot → closing hero. Keep product scale and branding.",
    textZh: "生成8帧开箱镜头清单：桌上盒子→手打开→取出手办→细节特写→转盘展示→结尾英雄镜头",
    tags: ["开箱", "产品", "多帧", "转盘", "品牌"],
    style: "composition",
  },

  // ============================================================
  // 二）电商 / 产品合成
  // ============================================================
  {
    id: "lib_011",
    category: "电商/产品合成",
    subcategory: "厨房场景",
    text: "Merge image1 (product) with image2 (modern kitchen). Place the product on a **marble countertop**, keep realistic reflections and shadows; color temperature ~5000K, slight vignette.",
    textZh: "产品图与厨房场景融合，放置在大理石台面上，保持真实反射和阴影",
    tags: ["电商", "厨房", "大理石", "产品合成", "反射"],
    style: "product",
  },
  {
    id: "lib_012",
    category: "电商/产品合成",
    subcategory: "化妆品",
    text: "Cosmetics bottle on **acrylic pedestal**, seamless paper backdrop, softbox from right, subtle gradient background, specular highlights controlled.",
    textZh: "化妆品瓶放在亚克力展台上，无缝纸背景，右侧柔光箱",
    tags: ["化妆品", "亚克力", "柔光箱", "渐变背景", "高光"],
    style: "product",
  },
  {
    id: "lib_013",
    category: "电商/产品合成",
    subcategory: "球鞋",
    text: "Sneakers on **concrete block**, low-angle hero shot, studio rim light, faint haze for depth.",
    textZh: "球鞋放在混凝土块上，低角度英雄镜头，影棚轮廓光",
    tags: ["球鞋", "混凝土", "低角度", "轮廓光", "薄雾"],
    style: "product",
  },
  {
    id: "lib_014",
    category: "电商/产品合成",
    subcategory: "手机爆炸图",
    text: "Smartphone **floating exploded view**: separated layers for screen, mid-frame, camera module; dark studio, glossy reflections managed.",
    textZh: "手机浮动爆炸视图：屏幕、中框、摄像头模组分层展示",
    tags: ["手机", "爆炸图", "浮动", "暗色影棚", "产品"],
    style: "product",
  },
  {
    id: "lib_015",
    category: "电商/产品合成",
    subcategory: "手表微距",
    text: "Watch macro shot, **90° top-down**, soft diffused light, brushed metal texture visible, anti-alias text on dial.",
    textZh: "手表微距拍摄，90°俯视，柔光漫射，拉丝金属纹理可见",
    tags: ["手表", "微距", "俯视", "金属纹理", "柔光"],
    style: "product",
  },

  // ============================================================
  // 三）泳装时尚摄影（基于项目场景的增强）
  // ============================================================
  {
    id: "lib_016",
    category: "泳装/时尚摄影",
    subcategory: "海滩日落",
    text: "Professional swimwear fashion photography at golden hour beach. Model standing at water's edge, gentle waves lapping at feet. Warm amber sunlight backlighting through sheer fabric, creating a luminous halo effect. Shot with Canon EOS R5, 85mm f/1.2 lens at f/2. Sand texture visible, water droplets glistening on skin. Editorial magazine quality, Vogue-level composition. Model wearing designer swimwear, confident posture, slight wind in hair.",
    textZh: "专业泳装时尚摄影，黄金时段海滩，逆光琥珀色阳光穿过薄纱",
    tags: ["泳装", "海滩", "日落", "逆光", "黄金时段", "时尚"],
    style: "scene",
  },
  {
    id: "lib_017",
    category: "泳装/时尚摄影",
    subcategory: "悬崖海景",
    text: "High-end swimwear editorial on dramatic cliff edge overlooking turquoise ocean. Model in powerful contrapposto pose, one hand on hip, chin slightly raised. Harsh midday sun creating bold geometric shadows on body. Camera: Hasselblad X2D, 65mm f/2.8. Deep blue sky, white sea foam crashing against rocks below. Athletic swimwear design clearly visible, fabric tension and drape emphasized. Richard Avedon inspired minimalism.",
    textZh: "高级泳装编辑照，悬崖边缘俯瞰碧蓝海洋，正午强光创造几何阴影",
    tags: ["泳装", "悬崖", "海洋", "强光", "几何阴影", "编辑照"],
    style: "scene",
  },
  {
    id: "lib_018",
    category: "泳装/时尚摄影",
    subcategory: "热带雨林瀑布",
    text: "Lush tropical waterfall setting for swimwear editorial. Model wading in crystal-clear natural pool, water up to waist. Sunlight filtering through rainforest canopy creating dappled light patterns on skin and fabric. Canon 135mm f/2L, shallow depth of field separating model from verdant background. Water droplets on shoulders and swimwear creating prismatic reflections. Earthy, organic color palette. Peter Lindbergh natural beauty aesthetic.",
    textZh: "热带雨林瀑布场景，模特站在清澈天然水池中，阳光穿过树冠形成斑驳光影",
    tags: ["泳装", "瀑布", "热带", "自然光", "雨林", "有机色调"],
    style: "scene",
  },
  {
    id: "lib_019",
    category: "泳装/时尚摄影",
    subcategory: "豪华游艇",
    text: "Luxury yacht deck swimwear photoshoot. Model reclining on white sun lounger, Mediterranean Sea backdrop. Soft diffused overcast light, eliminating harsh shadows. Godox AD600 with 5-foot octabox modifier. Swimwear fabric detail in sharp focus, every stitch and pattern visible. Teak deck wood texture, polished chrome railings reflecting ambient light. Mario Testino glamour style, understated luxury.",
    textZh: "豪华游艇甲板泳装拍摄，地中海背景，柔光漫射阴天光线，低调奢华",
    tags: ["泳装", "游艇", "地中海", "柔光", "奢华", "甲板"],
    style: "scene",
  },
  {
    id: "lib_020",
    category: "泳装/时尚摄影",
    subcategory: "摩洛哥庭院",
    text: "Exotic Moroccan riad courtyard swimwear editorial. Model standing in ornate tiled doorway, geometric zellige patterns framing the composition. Dramatic chiaroscuro lighting from overhead skylight. Nikon Z9, 50mm f/1.4 at f/2.8. Rich terracotta and cobalt blue color palette. Model in flowing cover-up over swimwear, mosaic fountain in background. Annie Leibovitz storytelling approach.",
    textZh: "摩洛哥庭院泳装编辑照，精致瓷砖门框，天窗明暗对比布光",
    tags: ["泳装", "摩洛哥", "庭院", "明暗对比", "瓷砖", "异域风情"],
    style: "scene",
  },

  // ============================================================
  // 四）光影与摄影语汇
  // ============================================================
  {
    id: "lib_021",
    category: "光影/摄影语汇",
    subcategory: "影棚肖像",
    text: "Ultra-realistic studio portrait, subject (reference image) leaning elegantly against a chair back, wearing stylish dark attire. Shot from a slightly low angle to emphasize facial features and confident expression. Cinematic black-and-white tone, natural refined skin tone. Pure black background, 8K sharp detail, emphasizing texture of clothing, hair, and eyes, creating a dramatic, lifelike effect.",
    textZh: "超写实影棚肖像，微低角度拍摄，电影级黑白色调，纯黑背景8K清晰",
    tags: ["影棚", "肖像", "黑白", "8K", "电影感", "低角度"],
    style: "lighting",
  },
  {
    id: "lib_022",
    category: "光影/摄影语汇",
    subcategory: "雨天肖像",
    text: "Create a moody, cinematic black-and-white portrait. High-contrast lighting, with facial features emerging from deep shadows and bright highlights. Subject appears rain-soaked with irregular water droplets and rivulets on cheeks, forehead, jawline. Hair slightly damp and naturally clinging, a few strands falling across face. Dark minimalist background to emphasize illuminated face and water. Powerful emotional and photographic quality.",
    textZh: "情绪化电影黑白人像，高对比光影，雨淋状态，深邃阴影与明亮高光",
    tags: ["雨天", "黑白", "高对比", "情绪", "电影感"],
    style: "lighting",
  },
  {
    id: "lib_023",
    category: "光影/摄影语汇",
    subcategory: "老照片翻新",
    text: "Re-render an old photo technically and stylistically. Keep all people, clothing, poses, and backgrounds unchanged. Convert to modern portrait taken with a high-end digital camera, with vivid, vibrant color grading. Eliminate all color cast, saturate and invigorate colors. Replace harsh flash with soft studio lighting. Add catchlights in eyes, eliminate glass glare. Render at ultra-sharp 8K resolution with 85mm full-frame lens optical effects.",
    textZh: "老照片翻新重渲染，保持所有元素不变，转换为高端数码相机拍摄的现代肖像",
    tags: ["翻新", "老照片", "8K", "色彩校正", "85mm"],
    style: "lighting",
  },

  // ============================================================
  // 五）材质与质感
  // ============================================================
  {
    id: "lib_024",
    category: "材质/质感",
    subcategory: "毛绒玩具",
    text: "Transform the subject into a cute plush toy style with soft textures and rounded proportions. Preserve recognizable features. Warm felt or flannel texture, simplified sculpt with gentle embroidery details on eyes, mouth, and facial features. Warm pastel or neutral tones with smooth tonal transitions and understated stitching. Friendly cute expression, slightly oversized head, stubby limbs, plump silhouette. Charming, collectible feel.",
    textZh: "转为可爱毛绒玩具风格，柔软质感圆润比例，温暖毛毡纹理，手工玩偶感",
    tags: ["毛绒", "玩具", "柔软", "可爱", "手工"],
    style: "effect",
  },
  {
    id: "lib_025",
    category: "材质/质感",
    subcategory: "玻璃饰品",
    text: "Transform into an ornament carved from smooth molded glass with a high-gloss lacquer finish catching light from every angle. Surface feels supremely smooth and cool. Glossy enamel coating between ceramic and candy shell. Light flows across curves, subtle highlights blooming like soft sparks. Add a distinct metal charm cap and hanging ring at top center. Background color similar to input image.",
    textZh: "转为光滑模制玻璃饰品，高光亮漆面，金属挂饰帽和悬挂环",
    tags: ["玻璃", "饰品", "高光", "亮漆", "挂件"],
    style: "effect",
  },

  // ============================================================
  // 六）镜头语言 / 构图
  // ============================================================
  {
    id: "lib_026",
    category: "镜头/构图",
    subcategory: "平面图3D渲染",
    text: "Create a high-resolution, realistic 3D rendered floor plan from uploaded image. Bird's-eye view with slight angled perspective for depth. Accurately replicate room shapes, walls, and dimensions. Realistic interior materials: polished wood flooring, ceramic tiles, neutral wall colors. Place realistic furniture, lighting, and decor per standard home layout. Simulate natural daylight through windows. Fine details: door handles, baseboards, rugs, potted plants.",
    textZh: "从上传图片创建高分辨率逼真3D渲染平面图，鸟瞰视角略带倾斜角度",
    tags: ["平面图", "3D渲染", "鸟瞰", "室内设计", "建筑"],
    style: "composition",
  },
  {
    id: "lib_027",
    category: "镜头/构图",
    subcategory: "自拍视角",
    text: "Have the person in the photo take a selfie with [celebrity name], both smiling and looking at the camera. Location: [place]. POV perspective as if the viewer is holding the phone but not showing the phone itself. Bright lighting, natural expressions.",
    textZh: "照片中的人与名人自拍，两人微笑直视镜头，POV第一人称视角",
    tags: ["自拍", "POV", "名人", "第一人称", "自然表情"],
    style: "pose",
  },

  // ============================================================
  // 七）泳装姿势库
  // ============================================================
  {
    id: "lib_028",
    category: "泳装/姿势",
    subcategory: "S型曲线站姿",
    text: "Full-body fashion pose, model in S-curve contrapposto stance. Weight on right leg, left hip slightly pushed out. Right hand touching hair, left arm relaxed at side. Head tilted 15 degrees, gaze directly into camera. Shoulders at slight angle to lens. Emphasizes natural waist-to-hip ratio, highlights swimwear design on torso. Shot at eye level, 50mm lens, full-length frame.",
    textZh: "全身时尚S型曲线站姿，重心在右腿，右手触摸头发，直视镜头",
    tags: ["泳装", "S型曲线", "站姿", "全身", "时尚"],
    style: "pose",
  },
  {
    id: "lib_029",
    category: "泳装/姿势",
    subcategory: "行走动态",
    text: "Dynamic walking pose captured mid-stride. Model stepping forward with left foot, right foot trailing behind on toes. Arms swinging naturally, slight twist in torso. Hair caught in mid-air movement. Looking over right shoulder at camera with confident smile. Creates elongated leg line perfect for high-cut swimwear designs. Nikon 70-200mm f/2.8 at 135mm, fast shutter 1/1000s frozen motion.",
    textZh: "行走动态姿势，左脚迈出右脚在后，自然摆臂，回眸自信微笑",
    tags: ["泳装", "行走", "动态", "回眸", "迈步"],
    style: "pose",
  },
  {
    id: "lib_030",
    category: "泳装/姿势",
    subcategory: "坐姿优雅",
    text: "Elegant seated pose on smooth rock at beach. Model sitting sideways, knees together and bent to one side, feet pointed. One hand propping on rock surface, other hand resting on knee. Back straight, shoulders open. Looking slightly upward and to the left, serene expression. Emphasizes swimwear bottom design and leg extension. Soft directional lighting from camera left, 85mm portrait lens.",
    textZh: "海滩岩石上的优雅坐姿，侧坐双膝并拢偏向一侧，单手撑地",
    tags: ["泳装", "坐姿", "优雅", "岩石", "海滩"],
    style: "pose",
  },
  {
    id: "lib_031",
    category: "泳装/姿势",
    subcategory: "倚靠姿势",
    text: "Model leaning back against palm tree trunk, one foot flat against the tree, knee bent. Arms crossed loosely above head, fingers interlaced. Slight back arch creating elegant body line. Eyes closed, face tilted up toward sun, peaceful expression. Swimwear front design fully visible. Backlit by tropical sun, lens flare optional. Shot with 35mm wide-angle for environmental context.",
    textZh: "靠在棕榈树干上，一脚踩树干膝盖弯曲，双臂交叉过头，闭眼仰面",
    tags: ["泳装", "倚靠", "棕榈树", "闭眼", "热带"],
    style: "pose",
  },
  {
    id: "lib_032",
    category: "泳装/姿势",
    subcategory: "蹲姿力量感",
    text: "Athletic squatting pose on beach sand. Model in deep squat, weight on balls of feet, heels lifted. Elbows resting on knees, hands clasped. Direct eye contact with camera, intense confident expression. Highlights swimwear's fit and athletic design. Low camera angle looking up slightly, emphasizing power and strength. Dramatic side lighting from setting sun. 50mm lens, f/2.0 for shallow DOF.",
    textZh: "海滩沙地上运动蹲姿，深蹲重心在脚尖，双肘搁膝盖上，直视镜头",
    tags: ["泳装", "蹲姿", "运动", "力量感", "低角度"],
    style: "pose",
  },

  // ============================================================
  // 八）通用高质量提示词模板
  // ============================================================
  {
    id: "lib_033",
    category: "通用/高质量模板",
    subcategory: "专业摄影",
    text: "Professional fashion photography, masterpiece quality, ultra high resolution. Shot with medium format camera, professional studio lighting setup. Crisp details, accurate color reproduction, editorial magazine standard. Natural skin texture with visible pores, not over-smoothed. Slight film grain for authenticity. Realistic depth of field with natural bokeh.",
    textZh: "专业时尚摄影，大师级品质，超高分辨率，中画幅相机拍摄",
    tags: ["专业", "大师级", "高分辨率", "中画幅", "杂志标准"],
    style: "general",
  },
  {
    id: "lib_034",
    category: "通用/高质量模板",
    subcategory: "负面提示词通用",
    text: "blurry, low quality, distorted, deformed, bad anatomy, extra fingers, missing fingers, watermark, text, logo, signature, jpeg artifacts, cropped, out of frame, worst quality, low resolution, 3d render, cartoon, anime, illustration, over-smoothed skin, plastic skin",
    textZh: "通用负面提示词：模糊、低质量、变形、多余手指、水印、文字、标志",
    tags: ["负面", "通用", "质量控制"],
    style: "general",
  },
  {
    id: "lib_035",
    category: "通用/高质量模板",
    subcategory: "皮克斯风格",
    text: "Transform into stylized 3D Pixar-style scene. Keep core features but completely re-imagine with exaggerated cartoon proportions, large expressive eyes, rounded features, and cute toy-like appearance. Vibrant colors, soft textures, warm cinematic lighting. Add whimsical background details evoking Pixar's magical emotional storytelling.",
    textZh: "转为风格化3D皮克斯场景，夸张卡通比例，大而富有表现力的眼睛",
    tags: ["皮克斯", "3D", "卡通", "风格化", "温暖"],
    style: "effect",
  },
  {
    id: "lib_036",
    category: "通用/高质量模板",
    subcategory: "铅笔素描",
    text: "Generate as ultra-detailed 3D graphite pencil sketch on textured white notebook paper. Clear paper texture, subtle imperfections, natural fibers. Show subject drawing, pencil in hand making sketch come alive. Include eraser, sharpener, pencil shavings. Realistic shadows, smudges, detailed graphite residue around drawing area.",
    textZh: "超精细3D石墨铅笔素描，纹理白纸，展示绘画过程，橡皮铅笔屑",
    tags: ["素描", "铅笔", "手绘", "纸纹理", "石墨"],
    style: "effect",
  },
  {
    id: "lib_037",
    category: "通用/高质量模板",
    subcategory: "图片融合",
    text: "Seamlessly blend two images into a visually balanced composition. Naturally mix the main elements of both images, ensuring harmonious unity of style, lighting, and background.",
    textZh: "将两张图片无缝融合为视觉平衡的构图，风格、光线和背景和谐统一",
    tags: ["融合", "双图", "合成", "平衡"],
    style: "general",
  },
  {
    id: "lib_038",
    category: "通用/高质量模板",
    subcategory: "节日肖像",
    text: "Transform photo into warm, refined holiday portrait. Preserve person's real face, skin tone, expressions, and features unchanged. Re-style with soft festive lighting and warm golden highlights. Decorate with evergreen branches, warm string lights, delicate bokeh lights. Rich reds, forest greens, cozy textures. Classic greeting card atmosphere. Elegant, warm, timeless. Not cartoon style.",
    textZh: "转为温暖精致的节日肖像，保持真实面容，柔和节日灯光和金色高光",
    tags: ["节日", "温暖", "金色", "圣诞", "贺卡"],
    style: "effect",
  },
  {
    id: "lib_039",
    category: "通用/高质量模板",
    subcategory: "波普艺术",
    text: "Portrait in 1960s comic pop-art style with bold black outlines, saturated primary color blocks, and dense Ben-Day dot halftone shading. Facial features expressive, stylized, slightly exaggerated. Clean powerful composition full of pop-art energy and vintage printing charm. Full bleed, no border.",
    textZh: "1960年代漫画波普艺术风格肖像，粗黑轮廓线，饱和原色块，网点阴影",
    tags: ["波普", "漫画", "复古", "网点", "原色"],
    style: "effect",
  },

  // ============================================================
  // 知识库提示词（来自本地 AIGC创意猎人知识库，共 78 条）
  // ============================================================
  {
    id: "kb_1",
    category: "创意合成",
    subcategory: "影子",
    text: "A high-resolution vertical Pixar-style 3D character illustration. Main character: Salvador Dali. Background: flat clean yellow. Key Concept: The shadow cast behind him takes the form of a surreal melted clock inspired by The Persistence of Memory. Pixar-like rendering with filmic grain, soft shadows, warm color grading.",
    textZh: "高分辨率纵向皮克斯风格3D角色插画，人物背后的影子呈现超现实融化的时钟形态",
    tags: ["影子", "创意", "皮克斯", "3D", "超现实"],
    style: "composition",
  },
  {
    id: "kb_2",
    category: "创意合成",
    subcategory: "刺绣",
    text: "根据人物五官特征设计一套6个刺绣补丁：1)双手眨眼和平手势 2)眼睛闪闪发光可爱哭泣 3)张开双臂大大拥抱 4)抱着小枕头睡姿 5)自信指向前方带闪光 6)飞吻。用于包或衣服，细节精美，设计经典",
    textZh: "根据人物五官特征设计一套6个刺绣补丁，用于包或衣服，细节精美",
    tags: ["刺绣", "创意", "补丁", "设计"],
    style: "composition",
  },
  {
    id: "kb_3",
    category: "创意合成",
    subcategory: "3D宝利来",
    text: "将人物变成可爱的3D样式，放在宝利来相片纸里，人物正在奔跑，一只脚夸张地跑出相纸范围，背景是程序员工作场景，相纸被一只手拿着",
    textZh: "3D人物在宝利来相纸中奔跑，一只脚跑出相纸，相纸被手拿着",
    tags: ["3D宝利来", "创意", "宝利来", "奔跑"],
    style: "composition",
  },
  {
    id: "kb_4",
    category: "产品表现",
    subcategory: "微缩景观",
    text: "Minimalist surreal high-end advertisement featuring a real [brand/product] at center of monochromatic studio. Product opened to reveal surreal inner world. Use dual-color palette, cinematic product photography, hyper-realistic textures.",
    textZh: "极简超现实高端广告，单色影棚中产品居中，打开后展现超现实内部世界",
    tags: ["微缩景观", "产品表现", "极简", "超现实"],
    style: "product",
  },
  {
    id: "kb_5",
    category: "产品表现",
    subcategory: "超现实",
    text: "[Product by Brand] in a surreal minimalist paper-glass style advertisement. Product centered, crafted from translucent frosted glass-paper. Soft cinematic lighting.",
    textZh: "产品以超现实极简纸玻璃风格广告呈现，半透明磨砂玻璃纸材质",
    tags: ["超现实", "产品表现", "磨砂玻璃", "极简"],
    style: "product",
  },
  {
    id: "kb_6",
    category: "风格模板",
    subcategory: "图标",
    text: "Create a cute 90s cartoon style icon with face, big expressive eyes, friendly smile. Arms and legs with fun poses, white gloves, colorful shoes. Bold outlines, pastel colors, bubbly proportions.",
    textZh: "可爱的90年代卡通风格图标，大眼睛友好微笑，粗线条柔和色调",
    tags: ["图标", "风格", "90年代", "卡通"],
    style: "general",
  },
  {
    id: "kb_7",
    category: "图标设计",
    subcategory: "3D物品",
    text: "A highly detailed 3D isometric icon of [INSERT OBJECT], inspired by Dieter Rams Braun design. Airbnb 2024 icon language: miniature diorama, crisp edges, realistic textures, soft handcrafted realism.",
    textZh: "高细节3D等距图标，受Dieter Rams博朗设计启发，Airbnb 2024图标语言",
    tags: ["3D物品", "icon", "等距", "图标"],
    style: "effect",
  },
  {
    id: "kb_8",
    category: "产品表现",
    subcategory: "创意产品",
    text: "以品牌为灵感的 产品照片，柔和浅灰背景，摄影棚灯光，产品清晰锐利，包装体现品牌色彩和风格",
    textZh: "以品牌为灵感的产品照片，柔和浅灰背景，摄影棚灯光",
    tags: ["创意产品", "产品表现", "品牌", "摄影棚"],
    style: "product",
  },
  {
    id: "kb_10",
    category: "品牌创意",
    subcategory: "制药风格商品",
    text: "A square-format digital photograph showing a fictional pharmaceutical-style product. Box with bold product name, witty line like Take one daily. Silver blister pack with themed pills shaped like icon/logo. Soft lighting, modern packaging aesthetic.",
    textZh: "正方形数码照片展示虚构药品风格产品，银色泡罩包装含主题药丸形状",
    tags: ["制药风格", "品牌创意", "包装", "药品"],
    style: "product",
  },
  {
    id: "kb_11",
    category: "图标设计",
    subcategory: "AirBnB风格",
    text: "A highly detailed 3D isometric icon of [OBJECT]. Airbnb 2024 icon language: miniature diorama, crisp edges, realistic textures, soft handcrafted realism. Three-quarter front-left isometric view. Soft neutral studio lighting. Clean white background, no drop shadow.",
    textZh: "Airbnb风格3D等距图标，微缩场景，精细边缘，逼真纹理，白色干净背景",
    tags: ["AirBnB风格", "icon", "等距", "3D"],
    style: "effect",
  },
  {
    id: "kb_12",
    category: "3D/立体",
    subcategory: "3D微缩建筑",
    text: "3D chibi-style miniature concept store of brand, exterior inspired by iconic product. Two floors with glass windows showing cozy interior. Tiny figures stroll with benches and plants. Cinema 4D rendering, blind-box toy aesthetic.",
    textZh: "3D Q版微缩概念店，外观灵感来自标志性产品，C4D渲染盲盒玩具美学",
    tags: ["3D微缩建筑", "3D", "概念店", "C4D"],
    style: "effect",
  },
  {
    id: "kb_13",
    category: "艺术风格",
    subcategory: "现实与画作",
    text: "Use uploaded photo as face reference for large painted portrait in background and woman in foreground. Stylish cinematic scene, woman sitting in luxury office. Background: artistic portrait with expressive pastel brushstrokes pink peach beige. Soft daylight, fashion-editorial mood.",
    textZh: "以照片作为面部参考，背景大型绘画肖像，前景女性坐在豪华办公室中",
    tags: ["现实与画作", "艺术", "肖像", "画笔"],
    style: "lighting",
  },
  {
    id: "kb_15",
    category: "品牌创意",
    subcategory: "Neon Logo立体",
    text: "Close-up digital photo of human hand holding glowing neon blue square icon with logo. Blue light illuminates fingers, casting futuristic glow. Dark gradient background, cinematic lighting, modern tech aesthetic.",
    textZh: "手握发光霓虹蓝色方形图标Logo特写，蓝色光照亮手指，暗色渐变背景",
    tags: ["Neon Logo", "品牌创意", "霓虹", "科技感"],
    style: "product",
  },
  {
    id: "kb_16",
    category: "材质/质感",
    subcategory: "玻璃质感重塑",
    text: "Photorealistic 3D render: material glass with transparent and iridescent effects. Smooth polished surface with subtle reflections. Studio HDRI lighting, high intensity, angled top-left key light. Transparent with iridescent blue green purple hues, chromatic aberration, glow.",
    textZh: "照片级3D渲染：玻璃材质，透明虹彩效果，光滑表面微妙反射，HDRI影棚灯光",
    tags: ["玻璃质感", "材质", "虹彩", "3D渲染"],
    style: "effect",
  },
  {
    id: "kb_17",
    category: "艺术风格",
    subcategory: "黑白肖像艺术",
    text: "High-resolution black and white portrait art, editorial photography style. Soft gradient background mid-gray to near white. Fine film grain texture. Blurred yet stunning face emerging from shadow, not posed. Gentle directional light, soft diffusion. Negative space, no text.",
    textZh: "高分辨率黑白肖像艺术，编辑摄影风格，胶片颗粒质感，柔和渐变背景",
    tags: ["黑白肖像", "艺术", "胶片", "编辑摄影"],
    style: "lighting",
  },
  {
    id: "kb_18",
    category: "摄影风格",
    subcategory: "移轴微缩",
    text: "Tilt-shift miniature look, thin plane of focus through subject.",
    textZh: "移轴微缩效果，薄焦平面穿过主体",
    tags: ["移轴微缩", "摄影", "微缩", "移轴"],
    style: "scene",
  },
  {
    id: "kb_19",
    category: "创意合成",
    subcategory: "双重曝光",
    text: "Double exposure portrait, silhouette of person merging with landscape.",
    textZh: "双重曝光人像，人物剪影与风景融合",
    tags: ["双重曝光", "创意", "剪影", "融合"],
    style: "composition",
  },
  {
    id: "kb_20",
    category: "创意合成",
    subcategory: "出屏效果",
    text: "Super realistic top-down view, beautiful model standing on smartphone screen being lifted by hands. Strong forced perspective. Phone screen as dark floor, clean gray background, soft indoor lighting.",
    textZh: "超写实俯视图，模特站在手机屏幕上被双手举起，强烈强迫透视效果",
    tags: ["出屏效果", "创意", "强迫透视", "手机"],
    style: "composition",
  },
  {
    id: "kb_101",
    category: "创意合成",
    subcategory: "Q版求婚场景",
    text: "将照片里的两个人转换成Q版3D人物，场景换成求婚，背景换成淡雅五彩花瓣做的拱门，背景换成浪漫颜色，地上散落着玫瑰花瓣。除了人物采用Q版3D人物风格，其他环境采用真实写实风格。",
    textZh: "Q版3D人物求婚场景，五彩花瓣拱门，浪漫颜色，地上散落玫瑰花瓣",
    tags: ["Q版求婚", "创意", "3D", "求婚"],
    style: "composition",
  },
  {
    id: "kb_102",
    category: "3D/立体",
    subcategory: "3D Q版立体相框",
    text: "将场景中的角色转化为3D Q版风格，放在一张拍立得照片上，相纸被一只手拿着，照片中的角色正从拍立得照片中走出，呈现出突破二维相片边框、进入三维现实空间的视觉效果。",
    textZh: "3D Q版角色从拍立得照片中走出，突破二维边框进入三维现实空间",
    tags: ["3D相框", "3D", "拍立得", "出框"],
    style: "effect",
  },
  {
    id: "kb_103",
    category: "创意合成",
    subcategory: "复古宣传海报",
    text: "复古宣传海报风格，突出中文文字，背景为红黄放射状图案。画面中心位置有一位美丽的年轻女性，以精致复古风格绘制，面带微笑，气质优雅，具有亲和力。",
    textZh: "复古宣传海报风格，红黄放射状背景，中心美丽年轻女性，精致复古风格",
    tags: ["复古海报", "创意", "宣传", "复古"],
    style: "composition",
  },
  {
    id: "kb_104",
    category: "3D/立体",
    subcategory: "3D Q版中式婚礼",
    text: "将照片里的两个人转换成Q版3D人物，中式古装婚礼，大红颜色，背景囍字剪纸风格图案。男士身着红色长袍马褂，金色绣龙纹；女士秀禾服，红色基调，金色花纹与凤凰刺绣。",
    textZh: "Q版3D中式古装婚礼，大红颜色，囍字剪纸背景，男士长袍马褂女士秀禾服",
    tags: ["中式婚礼", "3D", "Q版", "古装"],
    style: "effect",
  },
  {
    id: "kb_105",
    category: "风格模板",
    subcategory: "吉卜力风格",
    text: "以吉卜力风格重绘这张照片",
    textZh: "以吉卜力风格重绘这张照片",
    tags: ["吉卜力", "风格", "重绘"],
    style: "general",
  },
  {
    id: "kb_106",
    category: "创意合成",
    subcategory: "角色穿越传送门",
    text: "照片中的角色的3D Q版形象穿过传送门，牵着观众的手，在将观众拉向前时动态地回头一看。传送门外的背景是程序员的书房，传送门内是角色的3D Q版世界，整体呈蓝色调。传送门散发着神秘的蓝色和紫色色调。",
    textZh: "3D Q版角色穿过传送门牵观众的手，门外程序员书房，门内Q版世界",
    tags: ["传送门", "创意", "3D", "穿越"],
    style: "composition",
  },
  {
    id: "kb_107",
    category: "3D/立体",
    subcategory: "个性化房间设计",
    text: "可爱3d风格，c4d渲染，轴测图。个性化房间设计，床、书架、沙发、绿植、电脑桌和电脑，墙上挂着绘画，窗外是城市夜景。",
    textZh: "可爱3D风格C4D渲染轴测图个性化房间设计，含床书架沙发绿植电脑桌",
    tags: ["房间设计", "3D", "C4D", "轴测图"],
    style: "effect",
  },
  {
    id: "kb_108",
    category: "3D/立体",
    subcategory: "乐高收藏品",
    text: "经典乐高人偶风格，一个微缩场景——一只动物站在我身旁。整个场景设定在一个透明玻璃立方体内，布景极简。微缩场景的底座是哑光黑色，配以银色装饰。底座上有标签牌写着动物名称和生物学分类信息。",
    textZh: "经典乐高人偶风格微缩场景，透明玻璃立方体内，哑光黑底座配银色装饰",
    tags: ["乐高", "3D", "收藏品", "微缩"],
    style: "effect",
  },
  {
    id: "kb_109",
    category: "创意合成",
    subcategory: "极简未来主义海报",
    text: "一张纵向（3:4）4K分辨率的极简未来主义展览海报，背景为超浅冷灰。流体3D metaball，形态为可口可乐经典汽水瓶，材质磨砂玻璃。Coca-Cola红色渐变，高位softbox柔光照明。主标题Coca-Cola经典红色logo位于中部被流体部分遮挡。",
    textZh: "极简未来主义展览海报，流体3D metaball可口可乐瓶形态，磨砂玻璃材质",
    tags: ["未来主义", "创意", "海报", "metaball"],
    style: "composition",
  },
  {
    id: "kb_110",
    category: "艺术风格",
    subcategory: "讽刺漫画生成",
    text: "一幅讽刺漫画风格的插画，采用复古美式漫画风格，背景是一个多层货架，货架上都是一样的红色棒球帽，帽子正面印有MAGA标语，帽侧贴着MADE IN CHINA标签。画面下方有价格牌，原价被划掉改为更高价格。",
    textZh: "讽刺漫画风格插画，复古美式漫画，红色棒球帽MAGA标语配中国制造标签",
    tags: ["讽刺漫画", "艺术", "美式漫画", "插画"],
    style: "lighting",
  },
  {
    id: "kb_111",
    category: "创意合成",
    subcategory: "PS2游戏封面",
    text: "PS2游戏封面图像，标题为Grand Theft Auto: Far Far Away，是一个设定在怪物史瑞克宇宙中的GTA风格游戏。",
    textZh: "PS2游戏封面，标题《Grand Theft Auto: Far Far Away》，史瑞克宇宙GTA风格",
    tags: ["PS2", "创意", "游戏封面", "GTA"],
    style: "composition",
  },
  {
    id: "kb_112",
    category: "3D/立体",
    subcategory: "3D情侣珠宝盒摆件",
    text: "根据照片内容打造细致精美的3D渲染收藏摆件，装置在柔和粉彩色调的展示盒中。打开盒盖呈现Q版角色甜蜜相望的场景。盒顶雕刻FOREVER TOGETHER字样。背景透过圆形窗户能看到阳光明媚的中国古典小镇天际线。",
    textZh: "3D情侣珠宝盒摆件，粉彩展示盒中Q版角色甜蜜相望，盒顶FOREVER TOGETHER",
    tags: ["珠宝盒", "3D", "摆件", "情侣"],
    style: "effect",
  },
  {
    id: "kb_113",
    category: "3D/立体",
    subcategory: "皮克斯3D风格",
    text: "以皮克斯3D风格重绘这张照片",
    textZh: "以皮克斯3D风格重绘这张照片",
    tags: ["皮克斯", "3D", "重绘"],
    style: "effect",
  },
  {
    id: "kb_114",
    category: "卡通风格",
    subcategory: "海贼王主题手办",
    text: "把照片中的人物变成《海贼王》动漫主题手办包装盒的风格，以等距视角呈现。包装盒内展示基于照片人物的动漫形象，旁边搭配日常必备物品。旁边呈现该手办本体的逼真渲染效果。",
    textZh: "海贼王主题手办包装盒风格，等距视角，盒内展示动漫形象搭配必备物品",
    tags: ["海贼王", "卡通", "手办", "包装盒"],
    style: "effect",
  },
  {
    id: "kb_115",
    category: "贴纸/表情包",
    subcategory: "Q版角色表情包",
    text: "创作一套以参考图片中的角色为主角的Q版表情包，共9个，排列成3x3网格。透明背景，1:1正方形构图，统一Q版吉卜力卡通风格。每个表情的动作神态各不相同，体现骚贱萌抓狂等情绪。",
    textZh: "Q版角色表情包9个3x3网格，透明背景，吉卜力卡通风格，各种情绪表情",
    tags: ["表情包", "贴纸", "Q版", "吉卜力"],
    style: "effect",
  },
  {
    id: "kb_116",
    category: "创意合成",
    subcategory: "小红书封面",
    text: "画一个小红书封面，要求有足够吸引力；字体醒目；文字大小按重要度分级；标题醒目颜色；背景使用吸引眼球的图案。",
    textZh: "小红书封面设计，字体醒目，文字按重要度分级，标题醒目颜色",
    tags: ["小红书", "创意", "封面", "设计"],
    style: "composition",
  },
  {
    id: "kb_117",
    category: "创意合成",
    subcategory: "泰坦尼克号",
    text: "将人物转换成可爱Q版3D造型场景，在豪华游轮最顶尖的船头。男士搂着女士的腰，女士双臂伸展迎着风，脸上洋溢着自由与畅快。黄昏暖色调，大海延展。",
    textZh: "Q版3D泰坦尼克号场景，豪华游轮船头，男士搂腰女士双臂伸展，黄昏暖色",
    tags: ["泰坦尼克号", "创意", "Q版", "游轮"],
    style: "composition",
  },
  {
    id: "kb_118",
    category: "3D/立体",
    subcategory: "Funko Pop公仔",
    text: "把照片中的人物变成Funko Pop公仔包装盒的风格，以等距视角呈现。包装盒内展示照片中人物形象，旁边搭配必备物品。旁边呈现公仔本体的逼真渲染效果。",
    textZh: "Funko Pop公仔包装盒风格，等距视角，盒内展示人物形象配必备物品",
    tags: ["Funko Pop", "3D", "公仔", "包装盒"],
    style: "effect",
  },
  {
    id: "kb_119",
    category: "品牌创意",
    subcategory: "名画人物麦片广告",
    text: "根据照片人物特征生成符合他特质的燕麦片搭配和包装设计，生成他作为麦片包装盒封面人物的广告封面。人物保持特征可爱Q版3d，c4d渲染风格。",
    textZh: "根据照片人物特征生成燕麦片包装设计，Q版3D封面人物，C4D渲染",
    tags: ["麦片广告", "品牌创意", "Q版", "C4D"],
    style: "product",
  },
  {
    id: "kb_120",
    category: "贴纸/表情包",
    subcategory: "Q版表情包chibi",
    text: "创作一套全新的chibi sticker，共六个独特姿势：1.双手比出剪刀手，俏皮眨眼；2.泪眼汪汪可爱哭泣；3.张开双臂大大拥抱姿势；4.侧卧入睡靠着迷你枕头；5.自信向前伸手指周围点缀闪亮特效；6.手势飞吻周围飘散爱心表情。",
    textZh: "chibi sticker六件套：剪刀手、哭泣、拥抱、入睡、自信指向、飞吻",
    tags: ["chibi", "贴纸", "表情包", "Q版"],
    style: "effect",
  },
  {
    id: "kb_121",
    category: "贴纸/表情包",
    subcategory: "扁平贴纸设计",
    text: "把这张照片设计成一个极简扁平插画风格的Q版贴纸，厚白边，保留人物特征，风格要可爱一些，人物要超出圆形区域边框，圆形区域为纯色不要3d感，透明背景。",
    textZh: "极简扁平插画Q版贴纸，厚白边，保留人物特征，超出圆形边框，透明背景",
    tags: ["扁平贴纸", "贴纸", "极简", "Q版"],
    style: "effect",
  },
  {
    id: "kb_122",
    category: "创意合成",
    subcategory: "日系双格漫画",
    text: "创建一张日系萌系双格漫画，上下排列，主题：少女总统的工作日常。角色形象日系萌系卡通女生，保留原图所有细节如服饰发型。第一格委屈巴巴单手托腮，第二格咬牙切齿暴怒脸涨红。",
    textZh: "日系萌系双格漫画，少女总统工作日常，第一格委屈第二格暴怒",
    tags: ["日系漫画", "创意", "双格", "萌系"],
    style: "composition",
  },
  {
    id: "kb_123",
    category: "创意合成",
    subcategory: "纸雕立体绘本",
    text: "多层折叠式纸雕立体绘本，放在书桌上，背景纯净。绘本呈现立体翻页书般的风格，比例为3:2横版。翻开的书页呈现魔童哪吒大战敖丙的场景，所有元素皆可精细折叠组合，呈现出逼真细腻的纸张折叠质感。",
    textZh: "多层折叠式纸雕立体绘本，3:2横版，翻开书页呈现哪吒大战敖丙场景",
    tags: ["纸雕", "创意", "立体绘本", "折叠"],
    style: "composition",
  },
  {
    id: "kb_124",
    category: "创意合成",
    subcategory: "全家福婚纱照",
    text: "将照片里转换成Q版3D人物，父母婚礼服饰，孩子是美丽的花童。父母西式婚礼服饰，父亲礼服，母亲婚纱。孩子手捧鲜花。背景是五彩鲜花做的拱门。整体放在一个相框里。",
    textZh: "Q版3D全家福婚纱照，父母西式婚礼服饰孩子花童，五彩鲜花拱门相框",
    tags: ["全家福", "创意", "婚纱", "Q版"],
    style: "composition",
  },
  {
    id: "kb_125",
    category: "创意合成",
    subcategory: "手绘信息图卡片",
    text: "创作一张手绘风格的信息图卡片，比例为9:16竖版。背景为带有纸质肌理的米色或米白色。以红黑相间大号毛笔草书字体突出标题。文字采用中文草书，整体布局分为2至4个清晰小节。",
    textZh: "手绘风格信息图卡片9:16竖版，纸质肌理米色背景，红黑草书标题",
    tags: ["信息图", "创意", "手绘", "卡片"],
    style: "composition",
  },
  {
    id: "kb_126",
    category: "创意合成",
    subcategory: "奇幻卡通插画",
    text: "一个卡通风格的角色，头部是一个带笑脸的电脑显示器，穿着手套和靴子，正开心地跳跃穿过一个发光的蓝色圆形传送门。背景是郁郁葱葱的奇幻森林景观，有高大的树木、蘑菇、鲜花、宁静的河流、漂浮的岛屿和多个月亮的星夜天空。",
    textZh: "卡通角色头部电脑显示器，跳跃穿越蓝色传送门，奇幻森林景观背景",
    tags: ["奇幻", "创意", "卡通", "传送门"],
    style: "composition",
  },
  {
    id: "kb_127",
    category: "创意合成",
    subcategory: "微型立体场景",
    text: "微型立体场景呈现，运用移轴摄影的技法，呈现出Q版孙悟空三打白骨精场景。",
    textZh: "微型立体场景，移轴摄影技法，Q版孙悟空三打白骨精",
    tags: ["微型场景", "创意", "移轴", "Q版"],
    style: "composition",
  },
  {
    id: "kb_128",
    category: "3D/立体",
    subcategory: "3D Q版情侣水晶球",
    text: "将人物转换成水晶球场景。整体环境：水晶球放在窗户旁桌面上，背景模糊暖色调。阳光透过球体洒下点点金光。水晶球内部人物是可爱Q版3D造型，相互满眼的爱意。",
    textZh: "3D Q版情侣水晶球，窗户旁桌面，阳光透过球体，内部角色满眼爱意",
    tags: ["水晶球", "3D", "情侣", "Q版"],
    style: "effect",
  },
  {
    id: "kb_129",
    category: "创意合成",
    subcategory: "Q版俄罗斯套娃",
    text: "把图片人物生成变成Q版可爱俄罗斯套娃。",
    textZh: "把图片人物生成变成Q版可爱俄罗斯套娃",
    tags: ["俄罗斯套娃", "创意", "Q版"],
    style: "composition",
  },
  {
    id: "kb_130",
    category: "创意合成",
    subcategory: "RPG风格角色卡片",
    text: "创建一张RPG收藏风格的数字角色卡。角色设定为Programmer，自信站立，配有与其职业相关的工具或符号。以3D卡通风格呈现，柔和光照，展现鲜明的个性。添加技能条或属性数值。卡片顶部添加标题横幅，底部放置角色名牌。",
    textZh: "RPG收藏风格数字角色卡，Programmer角色3D卡通风格，含技能条属性数值",
    tags: ["RPG", "创意", "角色卡", "3D"],
    style: "composition",
  },
  {
    id: "kb_131",
    category: "3D/立体",
    subcategory: "3D Q版大学拟人化",
    text: "给西北工业大学画一个拟人化的3D Q版美少女形象，体现学校航空航天航海三航特色。",
    textZh: "3D Q版大学拟人化美少女，体现航空航天航海三航特色",
    tags: ["大学拟人化", "3D", "Q版", "航空航天"],
    style: "effect",
  },
  {
    id: "kb_132",
    category: "品牌创意",
    subcategory: "快乐胶囊",
    text: "标题速效快乐胶囊，一颗上为星巴克绿下为透明的小药丸，上面印有星巴克logo，里面有很多咖啡豆。请在悲伤难过时服用，一日三次，一次两粒。",
    textZh: "速效快乐胶囊，星巴克绿配透明药丸，印logo内含咖啡豆，一日三次",
    tags: ["快乐胶囊", "品牌创意", "星巴克", "创意"],
    style: "product",
  },
  {
    id: "kb_133",
    category: "3D/立体",
    subcategory: "键盘ESC键帽微型立体",
    text: "一个超写实的等距视角3D渲染图，展示了一个微型电脑工作空间，置于一个半透明的机械键盘键帽内。键帽内部一个小人穿着舒适连帽衫坐在现代人体工学椅上面对一块发光的超写实电脑屏幕工作。",
    textZh: "超写实等距3D渲染，微型电脑工作空间在半透明机械键盘键帽内",
    tags: ["键帽", "3D", "微缩", "等距"],
    style: "effect",
  },
  {
    id: "kb_134",
    category: "创意合成",
    subcategory: "像素城市",
    text: "像素艺术风格的城市鸟瞰图，建筑由像素块堆叠而成。霓虹灯光彩斑斓，街道上车水马龙，屋顶绿植点缀其间，整体是夜间赛博朋克氛围。",
    textZh: "像素艺术城市鸟瞰图，霓虹灯光彩斑斓，夜间赛博朋克氛围",
    tags: ["像素", "创意", "赛博朋克", "城市"],
    style: "composition",
  },
  {
    id: "kb_135",
    category: "创意合成",
    subcategory: "玻璃金字塔里的绿洲",
    text: "一座巨大的透明玻璃金字塔耸立在沙漠中央，阳光穿透玻璃折射出彩虹光芒。金字塔内部是一片生机勃勃的热带绿洲，有瀑布池塘和奇花异草。一个小小的人影站在前景仰望这座奇迹般的建筑。",
    textZh: "沙漠中央透明玻璃金字塔，内部热带绿洲瀑布池塘，彩虹折射光芒",
    tags: ["玻璃金字塔", "创意", "绿洲", "沙漠"],
    style: "composition",
  },
  {
    id: "kb_136",
    category: "摄影风格",
    subcategory: "海边沙滩泳装-金色时刻",
    text: "一位年轻女性穿着简洁白色比基尼，站在金色沙滩上，午后暖阳从侧后方45度照射，在沙滩上投下柔和的长影。背景是湛蓝渐变的海洋，地平线处色彩饱和度最高。海风轻拂长发，自然飘动。浅景深，焦点在人物上，背景略微虚化。高分辨率写实摄影风格，胶片质感颗粒，暖色调。",
    textZh: "海边沙滩泳装金色时刻，白色比基尼，午后暖阳侧后方照射，浅景深暖色调",
    tags: ["海边沙滩", "摄影", "泳装", "金色时刻"],
    style: "scene",
  },
  {
    id: "kb_137",
    category: "摄影风格",
    subcategory: "海边礁石比基尼",
    text: "一位女性坐在黑色礁石上，穿着深蓝色比基尼，背景是波澜壮阔的蓝色海洋。午后的强侧光从右侧照射，在皮肤上形成漂亮的光影立体感。海浪拍打礁石激起白色泡沫，飞溅的水花在光线中闪烁。短发被海风吹起，表情放松自然。85mm镜头，浅景深，背景虚化成蓝绿色调块。电影感调色。",
    textZh: "海边礁石比基尼，深蓝色比基尼，强侧光光影立体感，85mm浅景深电影感",
    tags: ["礁石", "摄影", "比基尼", "电影感"],
    style: "scene",
  },
  {
    id: "kb_138",
    category: "摄影风格",
    subcategory: "热带岛屿泳池度假",
    text: "一位女性漂浮在无边泳池中，穿着热带印花连体泳衣，背后是棕榈树和蓝得发紫的海洋。俯拍视角，水面反射形成上下对称的双重影像。阳光直射，水面波纹产生光斑。热带度假村氛围，背景虚化处理。清新明亮的调色。",
    textZh: "热带岛屿无边泳池度假，俯拍视角，水面上下对称反射，清新明亮调色",
    tags: ["热带", "摄影", "泳池", "度假"],
    style: "scene",
  },
  {
    id: "kb_139",
    category: "艺术风格",
    subcategory: "日落剪影泳装",
    text: "一位女性穿着黑色连体泳衣，站在日落海滩上，背对镜头，轮廓被橙色和紫色渐变的晚霞勾勒出边缘光。天空大面积暖色调，云层有纹理。逆光拍摄，主体呈深色剪影，但发丝边缘被落日照亮形成金色轮廓线。氛围感极强。",
    textZh: "日落剪影泳装，黑色连体泳衣背对镜头，橙紫渐变晚霞金色轮廓线",
    tags: ["日落剪影", "艺术", "泳装", "逆光"],
    style: "lighting",
  },
  {
    id: "kb_140",
    category: "摄影风格",
    subcategory: "沙滩排球场景",
    text: "一位女性穿着白色运动型比基尼，正在模拟扣球动作，沙滩排球在头顶。下午阳光从上方照射，产生强烈的顶光效果。背景是明亮的白色沙滩和蓝色海洋。运动抓拍风格，动感瞬间，虚化的背景表现速度感。",
    textZh: "沙滩排球场景，白色运动型比基尼扣球动作，顶光效果运动抓拍",
    tags: ["沙滩排球", "摄影", "运动", "抓拍"],
    style: "scene",
  },
  {
    id: "kb_141",
    category: "摄影风格",
    subcategory: "白色沙滩连衣裙海边漫步",
    text: "一位女性穿着轻薄白色连衣裙，赤脚走在湿漉漉的沙滩上，海浪轻轻拍打脚踝。清晨或傍晚的柔和光线，没有强烈阴影。背景是宽阔的海岸线和远山。脚印在沙滩上留下痕迹。电影感构图，3:2横向比例，浅景深。",
    textZh: "白色连衣裙海边漫步，赤脚湿沙滩，清晨柔和光线，电影感3:2构图",
    tags: ["海边漫步", "摄影", "连衣裙", "电影感"],
    style: "scene",
  },
  {
    id: "kb_142",
    category: "创意合成",
    subcategory: "珊瑚礁浮潜",
    text: "一位女性穿着色彩鲜艳的印花比基尼，在清澈透明的珊瑚礁海域浮潜。俯拍视角，水下可见五彩斑斓的珊瑚和热带鱼群。阳光穿透水面形成壮观的光柱（上帝光线）。水下摄影风格，蓝绿色调为主，主体与海洋生物融为一体。",
    textZh: "珊瑚礁浮潜，印花比基尼，俯拍视角五彩珊瑚热带鱼，上帝光线水下摄影",
    tags: ["浮潜", "创意", "珊瑚礁", "水下摄影"],
    style: "composition",
  },
  {
    id: "kb_143",
    category: "摄影风格",
    subcategory: "泳池玻璃墙人像",
    text: "一位女性靠在泳池玻璃墙边，穿着黑色一件式泳衣，背景是泳池内的蓝色水纹和光影。玻璃墙产生漂亮的水波折射效果，人物轮廓在蓝色水光映衬下显得白皙。城市天台泳池背景。商业时尚摄影风格。",
    textZh: "泳池玻璃墙人像，黑色一件式泳衣，水波折射效果，城市天台泳池背景",
    tags: ["泳池", "摄影", "玻璃墙", "商业摄影"],
    style: "scene",
  },
  {
    id: "kb_144",
    category: "创意合成",
    subcategory: "迪斯科波光泳池派对",
    text: "一位女性在闪烁灯光的泳池派对中，穿着银色亮片比基尼。彩色迪斯科灯光在水面上反射出无数光斑，背景是城市夜景天际线。上下曝光平衡，霓虹灯光色彩丰富，人物清晰。赛博朋克氛围。",
    textZh: "迪斯科泳池派对，银色亮片比基尼，彩色灯光水面反射，赛博朋克氛围",
    tags: ["泳池派对", "创意", "迪斯科", "赛博朋克"],
    style: "composition",
  },
  {
    id: "kb_145",
    category: "摄影风格",
    subcategory: "希腊海岛悬崖泳装",
    text: "一位女性站在圣托里尼式白色悬崖泳池边，穿着简约白色比基尼。背景是蓝顶教堂和爱琴海的全景。清晨柔和光线，建筑的白色与海洋的蓝形成完美色彩对比。低角度拍摄，人物与背景形成戏剧性构图。旅行摄影风格。",
    textZh: "圣托里尼悬崖泳池边白色比基尼，蓝顶教堂爱琴海全景，低角度旅行摄影",
    tags: ["希腊海岛", "摄影", "悬崖", "圣托里尼"],
    style: "scene",
  },
  {
    id: "kb_146",
    category: "创意合成",
    subcategory: "雨林瀑布背景泳装",
    text: "一位女性穿着绿色印花开衩连体泳衣，站在热带雨林瀑布前，水雾弥漫。背景是层层叠落的瀑布和翠绿植被，斑驳的光线从树冠穿透。绿色为主色调，瀑布产生的水汽形成朦胧前景。自然探险风格。",
    textZh: "雨林瀑布背景泳装，绿色印花开衩连体泳衣，翠绿植被斑驳光线自然探险",
    tags: ["雨林瀑布", "创意", "泳装", "自然探险"],
    style: "composition",
  },
  {
    id: "kb_147",
    category: "摄影风格",
    subcategory: "快艇甲板泳装",
    text: "一位女性站在白色豪华游艇甲板上，穿着海军蓝比基尼配白色罩衫。海风吹动长发和衣物，船身在蓝色海面上轻轻摇晃。远景为广阔的地平线和天空。电影《Pretty Woman》式的游艇度假氛围。",
    textZh: "豪华游艇甲板泳装，海军蓝比基尼白色罩衫，Pretty Woman式度假氛围",
    tags: ["游艇", "摄影", "甲板", "度假"],
    style: "scene",
  },
  {
    id: "kb_148",
    category: "创意合成",
    subcategory: "水下滑潜漂浮",
    text: "一位女性穿着黑色潜水服，在泳池底部做出优雅的漂浮姿势。底部马赛克瓷砖纹理在水中产生朦胧的倒影。上方光线穿透水面形成波光粼粼的纹路。蓝绿色调为主，水下摄影特有的浮力感。",
    textZh: "水下漂浮潜水，黑色潜水服，泳池底部马赛克瓷砖，波光粼粼蓝绿色调",
    tags: ["水下", "创意", "潜水", "漂浮"],
    style: "composition",
  },
  {
    id: "kb_149",
    category: "摄影风格",
    subcategory: "泳池躺椅日光浴",
    text: "一位女性躺在白色躺椅上，穿着白色比基尼和度假帽遮住半边脸，手持鸡尾酒。旁边是蓝色泳池和热带植物。顶光明亮但柔和，度假酒店躺椅场景。悠闲放松的夏日氛围。",
    textZh: "泳池躺椅日光浴，白色比基尼度假帽鸡尾酒，蓝色泳池热带植物夏日氛围",
    tags: ["日光浴", "摄影", "泳池", "度假"],
    style: "scene",
  },
  {
    id: "kb_150",
    category: "摄影风格",
    subcategory: "冲浪女孩",
    text: "一位女性趴在冲浪板上，在浪尖上滑行，穿着冲浪专用比基尼。背景是巨大的绿色海浪和远处的海滩。动态抓拍，溅起的水花包围人物。极限运动风格，大自然的力量感与人体美结合。",
    textZh: "冲浪女孩，冲浪专用比基尼，浪尖滑行动态抓拍，极限运动风格",
    tags: ["冲浪", "摄影", "极限运动", "抓拍"],
    style: "scene",
  },
  {
    id: "kb_151",
    category: "创意合成",
    subcategory: "沙滩帐篷露营泳装",
    text: "一位女性穿着驼色泳衣，裹着白色沙滩毯，站在海边沙滩帐篷旁。海边露营场景，帐篷是浅米色帆布质地，前景有篝火温暖感。背景是日落色彩的天空和大海。自由冒险的旅行摄影风格。",
    textZh: "沙滩帐篷露营，驼色泳衣白色沙滩毯，篝火温暖感，日落天空旅行摄影",
    tags: ["露营", "创意", "沙滩", "帐篷"],
    style: "composition",
  },
  {
    id: "kb_152",
    category: "创意合成",
    subcategory: "水坑反射倒影",
    text: "一位女性穿着红色一件式泳衣，雨后站在积水的街道上，积水形成完美的镜面反射。反射中可见人物和上方天空。城市夏日阵雨后的氛围，冷暖色调对比，红色泳衣成为视觉焦点。",
    textZh: "雨后积水街道水坑反射倒影，红色一件式泳衣，冷暖色调对比城市氛围",
    tags: ["倒影", "创意", "水坑", "反射"],
    style: "composition",
  },
  {
    id: "kb_153",
    category: "摄影风格",
    subcategory: "酒店大窗城市泳装",
    text: "一位女性站在酒店高层泳池边的大窗前，穿着黑色比基尼，背对镜头望向城市天际线。窗外是密密麻麻的城市建筑和远处的山峦。大画幅相机透视效果，背景虚化，城市与人物形成尺度对比。都市奢华感。",
    textZh: "酒店高层大窗前黑色比基尼背影，城市天际线，大画幅透视都市奢华感",
    tags: ["酒店", "摄影", "城市", "大窗"],
    style: "scene",
  },
  {
    id: "kb_154",
    category: "摄影风格",
    subcategory: "水上瑜伽",
    text: "一位女性在平静的湖面上做瑜伽倒立姿势，穿着深蓝色运动型泳衣。水面如镜完美反射人物的倒影。背景是环绕的森林和天空。对称构图，宁静禅意，自然与人的和谐。",
    textZh: "水上瑜伽倒立，深蓝色运动型泳衣，湖面镜面反射，对称构图宁静禅意",
    tags: ["水上瑜伽", "摄影", "瑜伽", "倒影"],
    style: "scene",
  },
  {
    id: "kb_155",
    category: "品牌创意",
    subcategory: "泳装复古杂志封面",
    text: "仿杂志封面的泳装女性特写，穿着亮黄色比基尼。棚内拍摄，强烈蝴蝶光从上往下打亮面部。纯白色背景，旁边有模拟的杂志标题栏和日期栏。复古60年代Vogue风格，明亮饱和的色调，人物自信微笑。",
    textZh: "泳装复古杂志封面，亮黄色比基尼蝴蝶光，纯白背景Vogue风格60年代",
    tags: ["杂志封面", "品牌创意", "复古", "Vogue"],
    style: "product",
  },
  {
    id: "kb_156",
    category: "创意合成",
    subcategory: "粉红泳池梦幻",
    text: "一位女性穿着粉红色比基尼，浸在粉红色泳池中。粉红色的池水与天空粉色晚霞呼应，产生超现实的粉色世界氛围。薰衣草色调的梦幻感，人物肤色与粉红池水融为一体。柔和的逆光轮廓。",
    textZh: "粉红泳池梦幻，粉红色比基尼，粉红池水粉色晚霞超现实氛围薰衣草色调",
    tags: ["粉红泳池", "创意", "梦幻", "超现实"],
    style: "composition",
  },
  {
    id: "kb_157",
    category: "摄影风格",
    subcategory: "码头栈桥泳装背影",
    text: "一位女性穿着白色泳衣，赤脚站在伸向大海的木制栈桥尽头，背对镜头望向远方。长发被海风吹起，轻纱质感的泳衣飘动。栈桥的延伸感增强了画面的纵深和孤独感。电影感色调，蓝色为主调。",
    textZh: "码头栈桥泳装背影，白色泳衣赤脚，木制栈桥延伸感，电影感蓝色主调",
    tags: ["栈桥", "摄影", "背影", "电影感"],
    style: "scene",
  },
  {
    id: "kb_158",
    category: "摄影风格",
    subcategory: "泳装时尚大片特写",
    text: "泳装女性腰部以上特写，穿着银色金属感比基尼。棚内硬光从左侧打亮，产生戏剧性明暗分界。高角度俯拍，强调锁骨线条。背景是黑色无缝背景。商业时尚摄影质感，皮肤高光完美。",
    textZh: "泳装时尚大片特写，银色金属感比基尼，硬光明暗分界，商业时尚摄影",
    tags: ["时尚大片", "摄影", "特写", "商业摄影"],
    style: "scene",
  },
  {
    id: "kb_159",
    category: "创意合成",
    subcategory: "水上滑梯抓拍",
    text: "一位女性从彩色水上滑梯冲出，穿着明亮橙色比基尼。溅起巨大的水花在空中凝固瞬间。背景是热带度假村的水上乐园滑道。高速快门凝固水花动态，主体清晰，动作感强。",
    textZh: "水上滑梯抓拍，橙色比基尼，巨大水花凝固瞬间，热带度假村水上乐园",
    tags: ["滑梯", "创意", "抓拍", "水花"],
    style: "composition",
  },
  {
    id: "kb_160",
    category: "艺术风格",
    subcategory: "海边岩石日落剪影",
    text: "一位女性穿着贴身黑色泳衣，坐在黑色岩石上，远眺日落。天际线被大太阳完整勾勒，女性剪影与太阳形成重叠关系。纯逆光剪影，橙色天空为背景，无任何细节可见只有轮廓，戏剧性氛围感。",
    textZh: "海边岩石日落剪影，贴身黑色泳衣，纯逆光剪影与太阳重叠，橙色天空",
    tags: ["日落剪影", "艺术", "岩石", "逆光"],
    style: "lighting",
  },
];

// Merge knowledge base data from JSON (568 prompts from H:\AI知识库)
const kbEntries: PromptEntry[] = knowledgeBaseData.map((item: Record<string, unknown>) => ({
  id: item.id as string,
  category: (item.category as string) || "通用",
  subcategory: (item.subcategory as string) || "",
  text: (item.text as string) || "",
  textZh: (item.textZh as string) || "",
  tags: (item.tags as string[]) || [],
  style: (item.style as PromptEntry["style"]) || "general",
  hasImages: (item.hasImages as boolean) || false,
  imgCount: (item.imgCount as number) || 0,
  author: (item.author as string) || "",
}));

// Deduplicate: prefer existing curated entries over JSON entries
const existingIds = new Set(_CURATED_LIBRARY.map((p) => p.id));
export const PROMPT_LIBRARY: PromptEntry[] = [
  ..._CURATED_LIBRARY,
  ...kbEntries.filter((p) => !existingIds.has(p.id)),
];

// Sort helper: prompts with images first
function sortByImagesFirst<T extends PromptEntry>(items: T[]): T[] {
  return [...items].sort((a, b) => {
    const aImg = a.hasImages ? 1 : 0;
    const bImg = b.hasImages ? 1 : 0;
    if (bImg !== aImg) return bImg - aImg;
    return (b.imgCount || 0) - (a.imgCount || 0);
  });
}

// Search/filter utilities
export function searchPrompts(query: string): PromptEntry[] {
  const q = query.toLowerCase();
  return sortByImagesFirst(
    PROMPT_LIBRARY.filter(
      (p) =>
        p.text.toLowerCase().includes(q) ||
        p.textZh.includes(query) ||
        p.tags.some((t) => t.includes(q)) ||
        p.category.includes(query) ||
        p.subcategory.includes(query)
    )
  );
}

export function getPromptsByCategory(category: string): PromptEntry[] {
  return sortByImagesFirst(PROMPT_LIBRARY.filter((p) => p.category === category));
}

export function getPromptsByStyle(style: PromptEntry["style"]): PromptEntry[] {
  return sortByImagesFirst(PROMPT_LIBRARY.filter((p) => p.style === style));
}

export function getScenePrompts(): PromptEntry[] {
  return sortByImagesFirst(PROMPT_LIBRARY.filter((p) => p.style === "scene"));
}

export function getPosePrompts(): PromptEntry[] {
  return sortByImagesFirst(PROMPT_LIBRARY.filter((p) => p.style === "pose"));
}

export function getCategories(): string[] {
  return [...new Set(PROMPT_LIBRARY.map((p) => p.category))];
}

export function getRelevantPrompts(theme: string, type: "scene" | "pose", count = 3): PromptEntry[] {
  const styleMatch = type === "scene" ? "scene" : "pose";
  const keywords = theme.toLowerCase().split(/[\s,，、]+/).filter(Boolean);

  // Expand Chinese keywords to include English equivalents
  const expandedKws = [...keywords];
  const zhToEn: Record<string, string[]> = {
    "泳装": ["swimwear", "beach", "fashion", "bikini", "swim"],
    "海滩": ["beach", "coastal", "ocean", "tropical", "sand"],
    "时尚": ["fashion", "editorial", "magazine", "vogue"],
    "摄影": ["photography", "studio", "lighting", "camera", "shot"],
    "产品": ["product", "ecommerce", "commercial"],
    "人像": ["portrait", "face", "identity"],
    "电商": ["ecommerce", "product", "studio"],
    "模特": ["model", "pose", "fashion"],
    "姿势": ["pose", "stance", "posture", "body"],
    "场景": ["scene", "setting", "location", "environment"],
    "日落": ["sunset", "golden hour", "dusk"],
    "热带": ["tropical", "rainforest", "palm", "exotic"],
    "影棚": ["studio", "lighting", "backdrop"],
  };
  for (const kw of keywords) {
    if (zhToEn[kw]) expandedKws.push(...zhToEn[kw]);
  }

  const scored = PROMPT_LIBRARY.filter((p) => p.style === styleMatch || p.style === "general")
    .map((p) => {
      let score = 0;
      for (const kw of expandedKws) {
        if (p.text.toLowerCase().includes(kw)) score += 3;
        if (p.textZh.includes(kw)) score += 3;
        if (p.tags.some((t) => t.includes(kw))) score += 2;
        if (p.category.toLowerCase().includes(kw)) score += 1;
        if (p.subcategory.toLowerCase().includes(kw)) score += 1;
      }
      // Bonus for having images
      if (p.hasImages) score += 2;
      return { prompt: p, score };
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score);

  return scored.slice(0, count).map((s) => s.prompt);
}
