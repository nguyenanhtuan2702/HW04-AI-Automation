# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pool-c.spec.js >> FR-17 Coupon management CRUD (Pool C) >> C-10 [negative] Negative minimum order amount (-1) is rejected
- Location: tests\pool-c.spec.js:46:5

# Error details

```
Error: create API answered HTTP 200 (value was accepted)

expect(received).toBeGreaterThanOrEqual(expected)

Expected: >= 400
Received:    200
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - heading "EShop Admin" [level=1] [ref=e5]
    - list [ref=e6]:
      - listitem [ref=e7] [cursor=pointer]: Dashboard
      - listitem [ref=e8] [cursor=pointer]: Danh mục
      - listitem [ref=e9] [cursor=pointer]: Sản phẩm
      - listitem [ref=e10] [cursor=pointer]: Mã Giảm Giá
      - listitem [ref=e11] [cursor=pointer]: Đơn hàng
      - listitem [ref=e12] [cursor=pointer]: Người dùng
      - listitem [ref=e13] [cursor=pointer]: Đăng xuất
  - generic [ref=e15]:
    - heading "Quản lý Mã Giảm Giá" [level=2] [ref=e16]
    - generic [ref=e17]:
      - heading "Tạo mã giảm giá mới" [level=3] [ref=e18]
      - generic [ref=e19]:
        - 'textbox "Mã coupon (VD: SAVE10)" [ref=e20]'
        - combobox [ref=e21]:
          - option "Phần trăm (%)" [selected]
          - option "Số tiền cố định (₫)"
        - 'spinbutton "Giá trị % (VD: 10)" [ref=e22]'
        - spinbutton "Đơn tối thiểu (₫)" [ref=e23]: "0"
        - textbox "Ngày hết hạn" [ref=e24]
        - spinbutton "Số lần dùng tối đa/người" [ref=e25]: "1"
      - button "Tạo mã" [ref=e26] [cursor=pointer]
    - table [ref=e27]:
      - rowgroup [ref=e28]:
        - row [ref=e29]:
          - columnheader "Mã" [ref=e30]
          - columnheader "Loại" [ref=e31]
          - columnheader "Giá trị" [ref=e32]
          - columnheader "Đơn tối thiểu" [ref=e33]
          - columnheader "Hết hạn" [ref=e34]
          - columnheader "Giới hạn/người" [ref=e35]
          - columnheader "Hành động" [ref=e36]
      - rowgroup [ref=e37]:
        - row [ref=e38]:
          - cell "SAVE10" [ref=e39]
          - cell "Phần trăm" [ref=e40]
          - cell "10%" [ref=e41]
          - cell "300,000 ₫" [ref=e42]
          - cell "2099-12-31" [ref=e43]
          - cell "1 lần" [ref=e44]
          - cell [ref=e45]:
            - button "Xóa" [ref=e46] [cursor=pointer]
        - row [ref=e47]:
          - cell "BIGBUY" [ref=e48]
          - cell "Cố định" [ref=e49]
          - cell "50,000 ₫" [ref=e50]
          - cell "500,000 ₫" [ref=e51]
          - cell "2099-12-31" [ref=e52]
          - cell "1 lần" [ref=e53]
          - cell [ref=e54]:
            - button "Xóa" [ref=e55] [cursor=pointer]
        - row [ref=e56]:
          - cell "VIP100" [ref=e57]
          - cell "Cố định" [ref=e58]
          - cell "100,000 ₫" [ref=e59]
          - cell "300,000 ₫" [ref=e60]
          - cell "2099-12-31" [ref=e61]
          - cell "2 lần" [ref=e62]
          - cell [ref=e63]:
            - button "Xóa" [ref=e64] [cursor=pointer]
        - row [ref=e65]:
          - cell "EXPIRED" [ref=e66]
          - cell "Phần trăm" [ref=e67]
          - cell "20%" [ref=e68]
          - cell "100,000 ₫" [ref=e69]
          - cell "Hết hạn" [ref=e70]
          - cell "1 lần" [ref=e71]
          - cell [ref=e72]:
            - button "Xóa" [ref=e73] [cursor=pointer]
        - row [ref=e74]:
          - cell "FR17PCTCHROMIUM-MXEUZ49C-C92E27" [ref=e75]
          - cell "Phần trăm" [ref=e76]
          - cell "15%" [ref=e77]
          - cell "200,000 ₫" [ref=e78]
          - cell "2099-12-31" [ref=e79]
          - cell "1 lần" [ref=e80]
          - cell [ref=e81]:
            - button "Xóa" [ref=e82] [cursor=pointer]
        - row [ref=e83]:
          - cell "FR17NEGCHROMIUM-MXEUZ432-A24EB3" [ref=e84]
          - cell "Phần trăm" [ref=e85]
          - cell "-10%" [ref=e86]
          - cell "0 ₫" [ref=e87]
          - cell "2099-12-31" [ref=e88]
          - cell "1 lần" [ref=e89]
          - cell [ref=e90]:
            - button "Xóa" [ref=e91] [cursor=pointer]
        - row [ref=e92]:
          - cell "FR17P100CHROMIUM-MXEUZ49D-969146" [ref=e93]
          - cell "Phần trăm" [ref=e94]
          - cell "100%" [ref=e95]
          - cell "0 ₫" [ref=e96]
          - cell "2099-12-31" [ref=e97]
          - cell "1 lần" [ref=e98]
          - cell [ref=e99]:
            - button "Xóa" [ref=e100] [cursor=pointer]
        - row [ref=e101]:
          - cell "FR17APIMAX0CHROMIUM-MXEUZ8BF-0FB2BD" [ref=e102]
          - cell "Cố định" [ref=e103]
          - cell "5,000 ₫" [ref=e104]
          - cell "0 ₫" [ref=e105]
          - cell "2099-12-31" [ref=e106]
          - cell "1 lần" [ref=e107]
          - cell [ref=e108]:
            - button "Xóa" [ref=e109] [cursor=pointer]
        - row [ref=e110]:
          - cell "FR17FIXCHROMIUM-MXEUZ82X-0B8BED" [ref=e111]
          - cell "Cố định" [ref=e112]
          - cell "75,000 ₫" [ref=e113]
          - cell "100,000 ₫" [ref=e114]
          - cell "2099-06-30" [ref=e115]
          - cell "3 lần" [ref=e116]
          - cell [ref=e117]:
            - button "Xóa" [ref=e118] [cursor=pointer]
        - row [ref=e119]:
          - cell "FR17MIN0CHROMIUM-MXEUZ8A5-00A403" [ref=e120]
          - cell "Cố định" [ref=e121]
          - cell "5,000 ₫" [ref=e122]
          - cell "0 ₫" [ref=e123]
          - cell "2099-12-31" [ref=e124]
          - cell "1 lần" [ref=e125]
          - cell [ref=e126]:
            - button "Xóa" [ref=e127] [cursor=pointer]
        - row [ref=e128]:
          - cell "FR17P101CHROMIUM-MXEUZ9AQ-261566" [ref=e129]
          - cell "Phần trăm" [ref=e130]
          - cell "101%" [ref=e131]
          - cell "0 ₫" [ref=e132]
          - cell "2099-12-31" [ref=e133]
          - cell "1 lần" [ref=e134]
          - cell [ref=e135]:
            - button "Xóa" [ref=e136] [cursor=pointer]
        - row [ref=e137]:
          - cell "FR17STORECHROMIUM-MXEUZB17-297FAF" [ref=e138]
          - cell "Cố định" [ref=e139]
          - cell "20,000 ₫" [ref=e140]
          - cell "50,000 ₫" [ref=e141]
          - cell "2099-01-15" [ref=e142]
          - cell "2 lần" [ref=e143]
          - cell [ref=e144]:
            - button "Xóa" [ref=e145] [cursor=pointer]
        - row [ref=e146]:
          - cell "FR17ZEROCHROMIUM-MXEUZCOY-27DC2A" [ref=e147]
          - cell "Cố định" [ref=e148]
          - cell "0 ₫" [ref=e149]
          - cell "0 ₫" [ref=e150]
          - cell "2099-12-31" [ref=e151]
          - cell "1 lần" [ref=e152]
          - cell [ref=e153]:
            - button "Xóa" [ref=e154] [cursor=pointer]
        - row [ref=e155]:
          - cell "FR17PCTFIREFOX-MXEUZDHQ-019BC7" [ref=e156]
          - cell "Phần trăm" [ref=e157]
          - cell "15%" [ref=e158]
          - cell "200,000 ₫" [ref=e159]
          - cell "2099-12-31" [ref=e160]
          - cell "1 lần" [ref=e161]
          - cell [ref=e162]:
            - button "Xóa" [ref=e163] [cursor=pointer]
        - row [ref=e164]:
          - cell "FR17FIXFIREFOX-MXEUZJP2-C0D490" [ref=e165]
          - cell "Cố định" [ref=e166]
          - cell "75,000 ₫" [ref=e167]
          - cell "100,000 ₫" [ref=e168]
          - cell "2099-06-30" [ref=e169]
          - cell "3 lần" [ref=e170]
          - cell [ref=e171]:
            - button "Xóa" [ref=e172] [cursor=pointer]
        - row [ref=e173]:
          - cell "FR17STOREFIREFOX-MXEUZNCY-0530E0" [ref=e174]
          - cell "Cố định" [ref=e175]
          - cell "20,000 ₫" [ref=e176]
          - cell "50,000 ₫" [ref=e177]
          - cell "2099-01-15" [ref=e178]
          - cell "2 lần" [ref=e179]
          - cell [ref=e180]:
            - button "Xóa" [ref=e181] [cursor=pointer]
        - row [ref=e182]:
          - cell "FR17BADTYPECHROMIUM-MXEUZRAB-B08AF9" [ref=e183]
          - cell "Cố định" [ref=e184]
          - cell "5,000 ₫" [ref=e185]
          - cell "0 ₫" [ref=e186]
          - cell "2099-12-31" [ref=e187]
          - cell "1 lần" [ref=e188]
          - cell [ref=e189]:
            - button "Xóa" [ref=e190] [cursor=pointer]
        - row [ref=e191]:
          - cell "FR17MINNEGCHROMIUM-MXEUZRZA-448810" [ref=e192]
          - cell "Cố định" [ref=e193]
          - cell "5,000 ₫" [ref=e194]
          - cell "-1 ₫" [ref=e195]
          - cell "2099-12-31" [ref=e196]
          - cell "1 lần" [ref=e197]
          - cell [ref=e198]:
            - button "Xóa" [ref=e199] [cursor=pointer]
        - row [ref=e200]:
          - cell "FR17NEGFIREFOX-MXEUZXLK-B5ED57" [ref=e201]
          - cell "Phần trăm" [ref=e202]
          - cell "-10%" [ref=e203]
          - cell "0 ₫" [ref=e204]
          - cell "2099-12-31" [ref=e205]
          - cell "1 lần" [ref=e206]
          - cell [ref=e207]:
            - button "Xóa" [ref=e208] [cursor=pointer]
        - row [ref=e209]:
          - cell "FR17APIMAX0FIREFOX-MXEV04EB-638FF6" [ref=e210]
          - cell "Cố định" [ref=e211]
          - cell "5,000 ₫" [ref=e212]
          - cell "0 ₫" [ref=e213]
          - cell "2099-12-31" [ref=e214]
          - cell "1 lần" [ref=e215]
          - cell [ref=e216]:
            - button "Xóa" [ref=e217] [cursor=pointer]
        - row [ref=e218]:
          - cell "FR17MIN0FIREFOX-MXEV026M-843CED" [ref=e219]
          - cell "Cố định" [ref=e220]
          - cell "5,000 ₫" [ref=e221]
          - cell "0 ₫" [ref=e222]
          - cell "2099-12-31" [ref=e223]
          - cell "1 lần" [ref=e224]
          - cell [ref=e225]:
            - button "Xóa" [ref=e226] [cursor=pointer]
        - row [ref=e227]:
          - cell "FR17NONADMINCHROMIUM-MXEV0D98-6A9DA7" [ref=e228]
          - cell "Cố định" [ref=e229]
          - cell "5,000 ₫" [ref=e230]
          - cell "0 ₫" [ref=e231]
          - cell "2099-12-31" [ref=e232]
          - cell "1 lần" [ref=e233]
          - cell [ref=e234]:
            - button "Xóa" [ref=e235] [cursor=pointer]
        - row [ref=e236]:
          - cell "FR17BADTYPEFIREFOX-MXEV0ENJ-55DC7C" [ref=e237]
          - cell "Cố định" [ref=e238]
          - cell "5,000 ₫" [ref=e239]
          - cell "0 ₫" [ref=e240]
          - cell "2099-12-31" [ref=e241]
          - cell "1 lần" [ref=e242]
          - cell [ref=e243]:
            - button "Xóa" [ref=e244] [cursor=pointer]
        - row [ref=e245]:
          - cell "FR17ZEROFIREFOX-MXEV0CLK-79EE32" [ref=e246]
          - cell "Cố định" [ref=e247]
          - cell "0 ₫" [ref=e248]
          - cell "0 ₫" [ref=e249]
          - cell "2099-12-31" [ref=e250]
          - cell "1 lần" [ref=e251]
          - cell [ref=e252]:
            - button "Xóa" [ref=e253] [cursor=pointer]
        - row [ref=e254]:
          - cell "FR17MINNEGFIREFOX-MXEV0C56-D55856" [ref=e255]
          - cell "Cố định" [ref=e256]
          - cell "5,000 ₫" [ref=e257]
          - cell "-1 ₫" [ref=e258]
          - cell "2099-12-31" [ref=e259]
          - cell "1 lần" [ref=e260]
          - cell [ref=e261]:
            - button "Xóa" [ref=e262] [cursor=pointer]
        - row [ref=e263]:
          - cell "FR17P100FIREFOX-MXEV0JNN-94BDE6" [ref=e264]
          - cell "Phần trăm" [ref=e265]
          - cell "100%" [ref=e266]
          - cell "0 ₫" [ref=e267]
          - cell "2099-12-31" [ref=e268]
          - cell "1 lần" [ref=e269]
          - cell [ref=e270]:
            - button "Xóa" [ref=e271] [cursor=pointer]
        - row [ref=e272]:
          - cell "FR17NONADMINFIREFOX-MXEV0RGF-DE2E4B" [ref=e273]
          - cell "Cố định" [ref=e274]
          - cell "5,000 ₫" [ref=e275]
          - cell "0 ₫" [ref=e276]
          - cell "2099-12-31" [ref=e277]
          - cell "1 lần" [ref=e278]
          - cell [ref=e279]:
            - button "Xóa" [ref=e280] [cursor=pointer]
        - row [ref=e281]:
          - cell "FR17P101FIREFOX-MXEV0R7D-8F3DA6" [ref=e282]
          - cell "Phần trăm" [ref=e283]
          - cell "101%" [ref=e284]
          - cell "0 ₫" [ref=e285]
          - cell "2099-12-31" [ref=e286]
          - cell "1 lần" [ref=e287]
          - cell [ref=e288]:
            - button "Xóa" [ref=e289] [cursor=pointer]
        - row [ref=e290]:
          - cell "FR17MIN0WEBKIT-MXEV0Y9T-B91DE5" [ref=e291]
          - cell "Cố định" [ref=e292]
          - cell "5,000 ₫" [ref=e293]
          - cell "0 ₫" [ref=e294]
          - cell "2099-12-31" [ref=e295]
          - cell "1 lần" [ref=e296]
          - cell [ref=e297]:
            - button "Xóa" [ref=e298] [cursor=pointer]
        - row [ref=e299]:
          - cell "FR17NEGWEBKIT-MXEV0Z08-0FDC8E" [ref=e300]
          - cell "Phần trăm" [ref=e301]
          - cell "-10%" [ref=e302]
          - cell "0 ₫" [ref=e303]
          - cell "2099-12-31" [ref=e304]
          - cell "1 lần" [ref=e305]
          - cell [ref=e306]:
            - button "Xóa" [ref=e307] [cursor=pointer]
        - row [ref=e308]:
          - cell "FR17MINNEGWEBKIT-MXEV19HM-5265AE" [ref=e309]
          - cell "Cố định" [ref=e310]
          - cell "5,000 ₫" [ref=e311]
          - cell "-1 ₫" [ref=e312]
          - cell "2099-12-31" [ref=e313]
          - cell "1 lần" [ref=e314]
          - cell [ref=e315]:
            - button "Xóa" [ref=e316] [cursor=pointer]
```

# Test source

```ts
  56  |       if (tc.via === 'api' || tc.via === 'api-as-user') {
  57  |         let token = adminToken;
  58  |         if (tc.via === 'api-as-user') {
  59  |           const uid = uniqueSuffix(testInfo.project.name);
  60  |           const user = { ...nonAdminUser, email: fillPlaceholders(nonAdminUser.email, uid) };
  61  |           await registerUser(user);
  62  |           token = await apiLogin(user.email, user.password);
  63  |         }
  64  | 
  65  |         if (expected.outcome === 'api-delete-forbidden') {
  66  |           // The admin creates the coupon; the non-admin token then tries to delete it.
  67  |           const created = await createCouponViaApi(adminToken, input);
  68  |           expect(created.ok, 'setup: admin creates the coupon').toBeTruthy();
  69  |           const { id } = await created.json();
  70  |           const res = await deleteCoupon(token, id);
  71  |           const body = await res.text();
  72  |           expect.soft(expected.statusOneOf, `DELETE answered HTTP ${res.status} ${body}`).toContain(res.status);
  73  |           expect(await findStored(), 'coupon must still exist after the refused delete').toMatchObject({ id, code: input.code });
  74  |           return;
  75  |         }
  76  | 
  77  |         const res = await createCouponViaApi(token, input);
  78  |         const body = await res.text();
  79  |         const stored = await findStored();
  80  |         if (expected.outcome === 'api-forbidden') {
  81  |           expect.soft(expected.statusOneOf, `API answered HTTP ${res.status} ${body}`).toContain(res.status);
  82  |         } else {
  83  |           expect.soft(res.status, `API answered HTTP ${res.status} ${body}`).toBeGreaterThanOrEqual(400);
  84  |         }
  85  |         expect(stored, `coupon must not be stored, found ${JSON.stringify(stored)}`).toBeUndefined();
  86  |         return;
  87  |       }
  88  | 
  89  |       // ---------------- Admin UI cases ----------------
  90  |       if (expected.outcome === 'deleted') {
  91  |         const res = await createCouponViaApi(adminToken, input);
  92  |         expect(res.ok, 'setup: create the coupon to delete').toBeTruthy();
  93  |       }
  94  | 
  95  |       const admin = new AdminCouponPage(page);
  96  |       const dialogs = [];
  97  |       page.on('dialog', async (dialog) => {
  98  |         dialogs.push(dialog.message());
  99  |         await dialog.accept();
  100 |       });
  101 |       let createCalls = 0;
  102 |       page.on('request', (req) => {
  103 |         if (req.method() === 'POST' && req.url().endsWith(CREATE_PATH)) createCalls += 1;
  104 |       });
  105 |       await admin.open(adminToken);
  106 | 
  107 |       const submitAndWaitForApi = async () => {
  108 |         const responsePromise = page.waitForResponse(
  109 |           (r) => r.url().endsWith(CREATE_PATH) && r.request().method() === 'POST'
  110 |         );
  111 |         await admin.submitButton.click();
  112 |         return responsePromise;
  113 |       };
  114 | 
  115 |       switch (expected.outcome) {
  116 |         case 'created': {
  117 |           await admin.fillForm(input);
  118 |           const res = await submitAndWaitForApi();
  119 |           expect(res.ok(), `create API answered HTTP ${res.status()}`).toBeTruthy();
  120 |           const row = admin.rowFor(input.code);
  121 |           await expect(row).toBeVisible();
  122 |           await expect(row.getByRole('cell')).toHaveText([input.code, ...expected.row, 'Xóa']);
  123 |           break;
  124 |         }
  125 | 
  126 |         case 'stored': {
  127 |           await admin.fillForm(input);
  128 |           const res = await submitAndWaitForApi();
  129 |           expect(res.ok()).toBeTruthy();
  130 |           await expect(admin.rowFor(input.code)).toBeVisible();
  131 |           expect(await findStored()).toMatchObject({ code: input.code, ...expected.stored });
  132 |           break;
  133 |         }
  134 | 
  135 |         case 'list-shows': {
  136 |           for (const code of expected.codes) {
  137 |             await expect(admin.rowFor(code), `seeded coupon ${code} listed`).toBeVisible();
  138 |           }
  139 |           await expect(admin.rowFor(expected.expiredCode)).toContainText(expected.expiredLabel);
  140 |           await expect(admin.rowFor('SAVE10')).not.toContainText(expected.expiredLabel);
  141 |           break;
  142 |         }
  143 | 
  144 |         case 'deleted': {
  145 |           const row = admin.rowFor(input.code);
  146 |           await expect(row).toBeVisible();
  147 |           await row.getByRole('button', { name: 'Xóa' }).click();
  148 |           await expect(row).toHaveCount(0);
  149 |           expect(await findStored(), 'coupon must be gone from the API').toBeUndefined();
  150 |           break;
  151 |         }
  152 | 
  153 |         case 'rejected': {
  154 |           await admin.fillForm(input);
  155 |           const res = await submitAndWaitForApi();
> 156 |           expect(res.status(), `create API answered HTTP ${res.status()} (value was accepted)`).toBeGreaterThanOrEqual(400);
      |                                                                                                 ^ Error: create API answered HTTP 200 (value was accepted)
  157 |           await expect.poll(() => dialogs.length, { message: 'an error message must be shown' }).toBeGreaterThan(0);
  158 |           await expect(admin.rowFor(input.code)).toHaveCount(expected.rowCountForCode);
  159 |           break;
  160 |         }
  161 | 
  162 |         case 'blocked-by-form': {
  163 |           await admin.fillForm(input);
  164 |           await admin.submitButton.click();
  165 |           const field = admin.fieldInput(expected.field);
  166 |           await expect(field).not.toHaveJSProperty('validationMessage', '');
  167 |           expect(await field.evaluate((el) => el.validity.valid)).toBe(false);
  168 |           expect(createCalls, 'no create request may be sent').toBe(0);
  169 |           if (input.code) await expect(admin.rowFor(input.code)).toHaveCount(0);
  170 |           break;
  171 |         }
  172 | 
  173 |         default:
  174 |           throw new Error(`Unknown expected outcome "${expected.outcome}" in ${tc.id}`);
  175 |       }
  176 |     });
  177 |   }
  178 | });
  179 | 
```