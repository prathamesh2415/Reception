/**
 * Engagement memory reel, shared across wedding and reception invites.
 *
 * Images are resolved CDN URLs from Wfolio share links (share pages cannot be used as <img src>).
 * Leave `image` as '' to show an "Engagement Photo" placeholder instead.
 */
const MEMORIES = [
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9082EYM8zkQ5/qkJdv-sN2oEYwABtXT8xdPgAVJ-qqHTM/oL6cTD5bECLiyCYDG_7x8T2KAw1izEc6/LMVODvk7egLMb1hGvTa670_XZ4KDb7OJ/G6ZpjUe9RG5c09ZdzkliEOYVyR2MEg-Z/lX79daUCSCo6Iy7l-FrXG44ndDADkxUn/gKc4mB4IfvidMPRiIX32X5h34eVhHSZJ/-QWyNyA9Mz-kx798wZvchGT1kUuxrLkX/qpxWnQUSqdGK9OS6u2KG9rj6tXuQRUSP/SEy1yVIs-xP3frJyWduAZY4fWhOc4MLB/Y52_WdloGZMDnbBALg7xh2EYD4JaGQsk/2bz0yKKyZbk.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9_qWwIBk9CtG/Z319Kx5zDACqkCtjic_2gvnbAxZIymVj/7AjcUmXQJYSYOiZlv1f_ksxfGZVkTQ-e/LAEQI2yKjg8vhEHimnxpnqtRyD29LeQQ/Q8lnoeec3ozqZb8vWlegda8pep1Vvw3a/xnzW14x3F3ZS9KVZCvxDEsQcwXuyhGBy/YcS_3IY6XPxyVzJhAn2eI10NV2HDrcVY/auobIx4ymg_IdOknhGyIup0W69ocw1cq/p-FO51Kuy3XbRsmAlaHYd3qpPf1r14ot/WtkiQyNVNRagzXQoZouk7H7gIrmGV8gC/NqYyqzYNWNmmMDfAlig7v8LUuywQguiJ/u0QqE5yOmJs.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9_qWwIBk9CtG/Z319Kx5zDAAua7rtvhChB62JdeyHm7I2/i4xZLqMXhhQzRj5Bg6XXxIsDfIsqRpoj/G7EPTI6_nfP25aKrHOYFUocR7Rn3fecI/RdXuyO8GKeoJz7eAdTcKZ7j9eK--cIUy/F5TklZxLu54ZAu_oxWUEupmGdFHfnWFH/ovDJQGofz53oiLmqNGQgxlOFFPBCdi0k/rP14mAzHSGcCtYOa5i8nPTQDB0aR1NLt/izcxjBpEakggen-WunNysH0kFtzoCSGO/gXgvc8-6Z1Q5x2FkfVbDIPblbXZO4wHE/gKTsfg6rSTMqkSyb_QZwOughOoOF-bah/zudyQSfXqf4.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9wFi4RI0bFhE/2Ic7xhxlqmNREVn1TE8LX5p9FC6nyorI/YEF_GjG5WxsHM6YmtmFzMar82QGsJOic/GnuTF4GfSKZX4JjMXZWrcRlJ33mKqxvP/sBIJYu1iExlMweXT2oj4oSx_fUabVm0t/Ejz9D-BZ9ksMvyqsc0ZxxfgiHvF0AN-Y/GPqDDoDrOrIDK2G6CgM8SRIT54B9k-1L/2heHZfXv2VlvcoJ8reQdGutoaKnMv9F4/P5eVIa10lKygOKcC_9Ez1FQQ-CP2Xj3t/EzjBTQi3tIKVkJgb9BEc101P5dsUIcY6/76Ro_AS1tGWJuIxrEkdRCWupLkoPfBPg/kNoiORt57T0.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9yYiOVLStfcq/Co4for_lQMvZu9b5l_CnwlrO9sbuC3Uh/4X0LwK_PjhBCWQl6cu7oJftmTcrXpq1l/IhqKlyoOeb1oIHTp6Cx6kyE5wUdpPgdi/vHfPZ2lRfBftKVy4Yq8J5PvUtS9JPo2Y/gMN9YqRdjKLC3LepO5kxQf2RxOeWRyax/tA4QVqbVno6JdajxUhZcs0f_1yTx-Hy2/Zfgz5yKHHtPtNWHgGkpVT1d-1nGnJqHQ/SVQSIJG21IcoWST-lXWb9uwDIAhc_zX_/0wKDSRDV4tCPkuNy4YwA0DeZY2al8s1Q/AgEuuZavRcNaDKOnKs-8oeL1mdwAwy3K/BFTdNiu-hS0.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F94vWwuncT7o2/f6fid_LO4vwNmqNg1I2vRHx1jfMwglpm/rYPrxEWj7otS3DwYHcrLy9qoGLk1dNsn/blYJJoYJh-POq7hq_hM-Pa4e8JjPCZ-j/6QPo6TXTQiMQCCCYfyUP_b0-4JZ_vN7F/UIo4JdhCmdE8ZyNNfKupkJ_Pd24hQsZk/Q-PXkMcEr-VafSryjkhOXgVuXtxup4fe/gnpKwih56PVOMNWrdR8Ow9EvuFCXviYs/G46F-6nJ5yBBI-J-1abWRDo-FO_AJUk9/udP8uIokCbvc2a0n9qm8GQF9OP5GlL6e/6-Yo6Rb4eoXB2TzPQQBW8kJl1ttvznY9/loUnyUvY6Os.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9wczDCwAvR0q/brpwbAVvnsTOgW3FEKVfwhkeJ73IKSuP/b0gAValcBsOfbIAspyFK0cuMuHl4B2tJ/VhFq8l8X81d6FGV1_me9WtUat6K7HcSM/Vnd6uaFRC22oUy0CAcQFE3Ix_Z4FYy0R/UOJW4x1_nhNt5pHAV6KYaYIoRhxWOjRB/Hxez80Vilmtqd88fmyuWVHZgJShaQBBt/uEMYQYlpDnHzOAobR159kk0f8b031Dx9/P-efv4tICgKvPBnYaIez3smKk_LDdE0B/Q5mT_d3NVQzxBjFpjMeN_uBiymt2s0L0/kUe1rwTUGaGhAKJig7VOcTxzmZ8rbXlB/vfoKAwQ9Bu0.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F965lgP1Bolg_/LuKfWh6ndHdQjwIMwDWrYwoau2MelqJm/-a5yo_O6om0CSGRq8MDyNG81Cx8njR2a/J1AFyjVHB84wdNy3ewPQehNe940IBZw4/_3zxDNW7agMhVqsidwrtnhpwmrvEuPwB/LxF91g8UQaFjWqYjbTZEoE7B-esmAKUK/krxMSp560MJ7UnbNK69Ht4tS-fksxqd3/juSxa9QZaUA7I30GMag3dMyDbbC_DmeG/CfztX_hLUAfNJhqv4WHdRTOY2mzv1o4-/Cg7vSbcWHCRc8JmmBj9JS3XpYF3Layar/B0OwPrltvbP2GWmKYzMk7j0x83s03qis/sbCk-hPye3w.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9-XEas9AL9lw/dv2E8NeuDl9MsgbB51bt_cY58wKIJ-ua/Lgj4znLFpBn3_bM4c1I9UUThvBAj3X8B/eh5Up9vdTMD47FoeuIHcmBm19NzvyYZ2/DvbwGFOlxQPifOM8EGkCLeRSiMveTAas/oJqUIBMQrs5goR5wHkARLqX1BYwBXlZe/eJYLNF5xMVGDtvdJX7rP_tcHncehd-GG/57wYKHT-EbgBm5iXsTEH49z0QkcVKLTW/jzQwh5aDcQ1TFb3uqUWjHrZpqYDV-JiT/X2vhsqXO7JAHuxCsY39RK6GLDs3BAgrv/ztwzAgSyo710wlhmWWOcawLdyoZu53eU/Hs_SemWBDGs.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seTBgb6NVCGEI_dZHt0J_QvD/Tf7MJ-lwdug40uH7zudiVzrCFj-niE6l/v4qC4ZWPYbKV7KIYr93Z9a8HLMLVe-ot/33aXhVr5rljpiYkl27tqy16PQ80mwhxM/xx12dhHZVbfb5MK3YdXrwxMcLa6fdvIn/C3k8e2yHDtEFzJC65VNR6u3WVK3FjNd4/VRp64RUOW6iwM7pYoUnPwtiGtIj0Ipkt/8oBbTKSpX6vlDYuth47ySgO-cgrMnHFD/m2ShLjCdmDr4fLx3hSf0XI7HS90P7NNo/snsee0B7iVT7ph2cmKfRdrM9oSahWNK2/7aa6sE8PERA.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seQmyCQHYz6If4s1ojC6Yndz/ZlGAxpMevkQbE38txAO5_jGSFMRpii46/sVHE8ZRclNmYGUzx5kzhXAWTL3jjQOqa/XhhBDbO9UlM53ws44oEVqu2ZvO2xCtMk/2Bigl5il_frdRVdmAZM8K3DFLJO7Tz5x/m8aGIJdc1hPHtgOwrWQklfZ_UWWybEl8/2C9joCkRThFXDgXLPFTJ-xVS44MoT3pI/1bNYiVXGYVD69RsBzhB6HqEGix1dyV4O/pncFwH0g_O37GEGkRqRQad_4WhwwQDPZ/bV0WKOxVcVTqfNp6BUdrCerx2ZjOSQpu/gon1ycqRGYs.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seTY8kHdoemmLDUg7NRAgTTk/Qv2wtyMR_jue0jp9sBPqtKyrXCc7o8m_/5FwzKasEpMfcA6j84Hkxk2yNfHwpw4sj/GwLwYYtC93QIHHf126md6D1P2XOmm0VE/hePuAcEvkozs_-F59WXcIdswXmfWnVBX/JDAIAE1fk95s26n-3wfns0j5fBG1rHJh/hK3FGciZBNpCvPKIw_2mpEGvASWfNrZE/rNCiMrD7lE3b8TqtnL5lNjwiWb5ysJp9/jCb-9vPB8FocQIKXpeSwQZEVKG9NI3Yp/1UDzGz02LsneAJfAfNYPLBDhRkXoFjgq/JSqCzmvqvF4.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seQIbQJPfSlWy29WmbjD_SkQ/yVEZaFxh2e2GfFo-jEUTUdvwY3BSDQ0n/bOUQysios-tbi7osM5SUSFm_gp0KsBdP/DMhQySiX_Ki_jNWGqsQRj1gHdGEEkILW/OMo4WUIWwYqQO3nxxqyYzrU-aAZnGM9j/Iv1Ftm6jFY4F-UzyGR6hvOVwco9JU2Q3/BRnDX8i6k52OPebUQlx5UnZEgmS30PYf/yoT_WTKcxvSC7Lst1kGZoAM1MUWf5GNU/uKTGNYHYndv9lFqRSRsDE3FiT-wPpiSr/ra3maECESr9g_sGIBMgN4tglNTuhzcrB/9Y4F56-zgfg.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seQ3wPBuc8FPlDOPRh_2p2Nx/95meWJPeWqLGe-MrWk_Sns9TvK4YzptP/LhG38YknBhBV2_fouszQ-ukJCU8wbH_G/6iXFpbEDavPIzroopyYGnJ__adSFEHA0/ZCw9FlktOYbjDvDGrPYOiuk6nG2IN2eg/Xyy0HG7joiSlVOY2IMhm1_yBs-nFFPtm/wQKGqsp53RA73hZhl-zrnVqwrTCJaYKy/D69KU3m50PxzH0bJeuYqBlQVFbXJzncc/h0hZFj71TqiKC2yYidvQVsc2PJdYWPBO/ghVhEm4TNyFLKVtlRMfuqZ19tC3kxlde/lSMEPtOOoFY.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9-1P570krL-L/Vi_wwsHrn76Red1mecN5XPpkjWVVWLxf/I6cbDYo1A0dXDtGiMHWd6yyCCB_xA76m/xI_LNX7Gxoq3LtuoKRHqkV5U6WmLSvPU/pDYS8EZhxW3fiZ_AQ4-zOUWvg_k8zgVh/JACxga3yrYev_WHR4L870kqym3Yf4NYo/K_ot1cRfd_ITYvs3fIbrau-hDVOq_LgC/wi8VV9tbgRp49c7CeAWw5tTbR1oV74LW/gZALYei4pAnFGhyAx2W9OO5h6WJ8pnIs/vSpNNEoKxu-nGHBf6VJ7m0KIfM5z_jQn/MKafJ9UvWif8mHD8jFqBUv8bnM1qBBiF/QO3bC-DsO7E.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seS2KOgVnPZg7LCbAeriDCiI/BMJUe_z5_1Zgf9ZxjBqpMUGnes9xFCSD/SGO9sWsZ2ARQX1YW7q2xPLugwD0sPDJw/m0mOqvNS7e69tkr-FdAHH8bZC-hi1aU7/44ZwttWp2XHDIuaPqcT7bguQO9MO4scn/at8x9mgXuDq6ArrqJmKxKx-elykxSvDy/AZBoneH_23hagTgmGrk4WMcBPLqaDqZr/2OtKbFPCNfQyM8CaojDUXn7IVk6RORpm/lvlL7Ik3bm5I1XgV5BdEik-voLsQ9Nro/PKYOlj4dLS1h6DRvFMF07bUQtFad72zx/maIVXYDu7g0.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9w6iIw7z62Jg/bu1c48R6seQUUPwRmEWqW4jLaI2_NbkI/G2ffh_wmqIAvcAFx-Vwk9bcVL2WKJq_3/jx79w9KdpBrKwf646jRT1FaITk8Iz1vB/1XmuMr7i10aZRHurOuwcgSPt-_QO5jjh/ExdWtZ5IVTeQU2qrfIPILtB74YjjaVNJ/BXxtPA5bKwQ_pd9AdHs5i2RR-80l7W4g/jvo7SfuTeGyVkY3x-bO09zM-ncpNDrL-/1EQnG2BX-QIvk_AKPwHMid2g0Z_1PtkF/CgxH-3pgYbTUxBOvvnblVxkCVr7EtDkI/7zxbGaq2_w8mhBa4xij3Kjvfyng4rPPX/-zQtWYTLhuI.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92Jx0hkkgyU1/TrJsQb0gxTEFhg2mcoYpJETXkULkWFQ2/tmtqxELyEU4N2u6cz-aXxKOzefDzMRkd/bVg6Xju3nUElxl1udUZZygEkqPOxoOCI/AbFAyPNyu249JCtLyKptyChbCKnXNjWG/FfkBkm4Fm85ZpeYIyVco--l4GVvjS1Hu/tJTMV14SE1NP8I_0Ed4s9hykdjn4w6cA/IC6aMEUf22Pw13YdAGz8iC5BfwpmWi7w/8YJIuRgucfdaRPng6QsK2vKl-6mYqwnN/MCLhPRFetkiB4tcreyzoUl2iMGu5uNHk/M8ZPQb7_N1zj5sj8vSCdWcead57myc6u/-LvQTDlH7l0.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92Jx0hkkgyU1/TrJsQb0gxTGuJ1QYMTpJmCRfJztSrmC-/Sln85CQEWpMLPf-0AyshWxpLGYcPZ3dY/VSPxXXhfrpeQ9W-r4MZwCavH_Z0FkrZi/d3JrhE75k5crVfHvyJhktjUFJJWE4o3_/3YUAv1tUoUobP4Gy6QeLG-PwdeQny-Hk/5dy5lWKO1d498DU9Sxe065euuj4zcMeZ/P1a-qJ8AarJ5pg6vt4fjVI7vXXibAgKo/1EnGxi2-mp9DiPExrLpq0MOXcgqvAFwk/AizCsO4SXWbIfSDTOHdOfAeuj-6c68Oa/RfMM4HsmSuMPH0jZJvahCt_BR-HkCKHX/BQ3B5LhCETk.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv0xbPRQqyiZHHrB8LCFPmHZ/W0d8MBAZEDb4785e38SSR3YPPQJUj5ft/sr_Oa8ylgApD38RjcewtLKXvPH16L4VJ/1XHCCxULNj1819WMv6kDdvORAXYqVQya/awlJ8mMX5qFFcZOwX4kefbBx4p4ds9_s/kAMq9ShsJAbH-pJGAaWqtAzkgu83lvS9/67s3vAio_xADIK14bG5fgMEWHjA9r5uG/kVFhNmnCrPfmIqwRMF13CXj3TEvxITEL/8C3aCATlWvP968JKNsTjSo-IBslPeXUw/sTaDkxlp7zIrqT9fdH2cI3eUZ_rnLKT8/pBH9kSwl0Po.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv2CXowpmzVsxTja7pquECk9/yso3PLH1xmakkONzwNfvm3ic6HlZTB5q/gc9amcOgIhU0f8vyycf-TlDzhgNe5Niw/KJV5lXiTwBLueIaaUgk5cjrk4SNKdIo9/BopMcnDvKml705nTVUZ5gpK-ZPZfNIfG/XWWC02URXz8E-jcgvKW6CoU5fkODU2Xa/CrwdTOeKfEArwfYMw1TEqcftQO0JIi9K/ua-2LdR_zlDZqPQ_aIa00ZCIPHiaNM_L/4Feyz00zVgn3Tjbctrx2mzGtCumMWGY0/-wBLKLfU-eJvG3eIEJMUMU4hPAI0SPZ7/sXes2BADaaI.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv0rTYSpSS1BQ3yWmu3Npc1L/Dz_YIE89y8JaI0I3ot3L1iknMYmp5m_c/aXn5hWhK7v4sndQtOdx9H3N3Ke4TdeZv/_6FS3JsD-stJdFaaocmyldOv2pmFCvPx/arjndi6yie9qXnqHFWtENJoAIkOMgrf8/mCbUfWIOxmE-KYczXMzx83oXaXpugFhU/rCOLa-1A0tDMR8Gh9r9TmG4he1daD62r/I4zbWpeyKhfSlqHwSga2-3xXAC4K-DDz/cILIa2rg8XFznkrAIrkVaTUGrUkHeMun/vBmzivWEfixxpwVIjZd1efVVY0W-ELGq/yVPxroIBYSY.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv02USfQAby7sdLqFr_cJOgx/MSNk537kf8SR5ZRvbAyfmTIIwy5J_ckz/i-OOkTL2pprbWZSaAYRomY7c3Yk0UctZ/weQYoLXE-1HbJ0KTFXGmrp2jLIHHardi/hvw7LciLv9UWJOUln61pBPjpkFecIqE8/pnKrIiGG2F7XF2KPvtLdIfWaMlECTaI4/lUV0Qh_V7qB92rvxxMrT9KWSUeQR7SGo/Rnd7JIkpRqTlGNZBFf3gPS-VFua1zDhR/BTDQQpQ1QhuMasFplPiv7RQzaSVaZKLu/E5MIIF3VTECs28RuFHfe0IuARZ0fDBxN/UFOhR4-twVg.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv0bVVcpLPP9D0ezF2ZDB9w2/3fcxbKIi4mJeQnuEXiEGniyEilamCOO4/veHslwwnZZZ_JcqqiVGO395RjyDR4QTM/I3wg9DGxzxZj5vtmGKrQcmif59_IOJlu/mCvZAGiTuqGEyc1f5PFcmk3Ye8x3hgC3/_0pXknyt-Mbh6xlEHVajCpeP7Sc66AOc/2_O6J3o08eZ6avYwmAkeKp6ga48_tktv/9lJCqBvGOcE0FT1KVEVcad00eL5fdW46/hITfgwSkJc_97sXuaRcYNcY2kXyd5SzU/tuwdw4N2vosXx2gxXVWoETSixaSpfVf2/pdM230aslDo.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv2CgWZJ2-L3O63Ggf-T2fpe/eIcdtvwK3mtqOanbLBd_nrmp7zghTqHv/K_lKRLPcInpxlWBqF7W1k9BHBFgfWHcl/RxtMInaaPFhOr1ZAX11AKnUEMoIJnI3U/LGk2bmrwXIvLyFeAOKGMcb2fwKCZFB3w/kvDeorPvoqzoe9SzZWxfdVLfHDC-AGAq/5jfRgxx0nhj_1Rfrq-H9fdws34PQEFGq/hR22VMAq3P8gz635gNgW9xJn3CWiP3Jw/2uZNKNAyDMUefblomofJjW9gao1Ixitr/HPNdszKL_kU6ajigdG0Ni_6MTKSMshrT/8tJq_45e6H4.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv0-BRFsmpSl-vvvUNayMUUw/c8m0rOK_f9ThWPPWSOqFSAFchAyUpV93/r4AkXeL19f9coeWeZ5-4Vpk5VrPZSdA_/BO_VaZ2qxla7uEmeMfmFE5nvDf4aWroH/AnF2a610X62mdG9XY_xUiEaF6jJlrRbx/1l-ErKmZGjVsQqjBaSY64gInFf1wosyx/6zNs-EtYe_tbGTRdDgtoFcD9Baqf3eYF/Wtzca7YnzE1OfICWQDppUGHTCdS6B65C/W9p5qw1cmKUgruKRGxX-0Rlgu6dAWhAw/wdQ9LnomCXwKCIpY6_6mEhHScKRRpKar/N8YonkcFZ6k.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv3KJpDSG7ZG-tDj3O4cY1xY/PKQsTk_MjPoct_gRtKWT4mj3XgW7jx4C/LVeal0p0OOCcuwju9CmyFhzu-GkxP8Ah/LLlSKJky97He0z6GfzkxoPtGmW6vD1sl/srmzBS0e87mQsb-HPCSfPpbXeClHfb2i/T_A3D0TUKhDvew-ZgkSSEg2sdpGEZYq6/6FgQvYiVSVWZU-u2whHDwdttbydhcY3a/NjSareipAnK8t7_en-dimQCsBUxBX0Ba/eIU-1pDHNac5vHCKcyN1WXE9GhrCntwG/JPaQz0od_jqRJNoqyw7WAa-O_fbWzgHW/pdQuOitRSH4.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv2uOHIcxNE_10vGp6Tllsmp/aosKros-1RIhL8G2IanSwIzl8pceWWiY/pMcX3Brl7PCDYOLh3qA5uc86u4CN7jWx/YT4oNUcsJ2VbgdgWjeqaAdFA0SllPJ4D/RXl-QtTwo2NATWT277HwKVf0pUwW_0V7/9N5M8dB5tZb22TyDwASTTFXPsWaq76AH/stG7nTpDQQNX8Rto-6Difpkej_txwD-f/ghdS2gwSEeOrttKDVzkissxmjJi4uZgj/NIbydaM3QLopwR5UiMOCEhXIAqoqqqZa/znd6qKLx9o4TY623ucKCi_IiJ9xT-ZzI/N6XcmF-bc9s.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv07jc10pc1xsFDiId6wKv_T/hrjfqL4mbKYcIHXfKb2gv0mFIBc2XrLT/81r7YeWSHdayL7-ViA3kOa_HyJwCixuV/52SshApYvROLsSOHMBDJGd_VIOceIw1W/yCBJvuMbGABNKWJ9tfEerTMgewRxQgom/sKi836rZa0yR44bMx-bL4STbYD9PatcW/0vZflLalwGUy43el01sXdQsa3gqeWqsw/tpwhZaR0uFwzsmmhA0raWxe23Rh45hy9/QeDMw6-4YMpDsWcy0x8LbWdye1ptPbBR/dPVW0RDq9PoghDhIrYb9xWrj2ohi5cSj/JLdWVkNLYxI.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv1Oy26fBzDKYAlGg2l0Ivgg/0Ze_5r8Z0eTd-2zfCGrcPFkO_PthqHa5/1pLCxhIlyVWbCz6GqOvEl1dDi-OREO9N/byxaWEHDTet_-eJnXEoODXwGSDs6MOWz/nRu6m43GyVr-Ndc4UQVK8ZVAIco7Cdrq/sigwe6UHWeWLlgw7dbIeWRaIdzYb3baj/zi8PQkCE1l63Cd2Uib_ZhbtaGbWOqctp/LhngCWDtJqGTqPsbMPIha1oXsDCS_IvF/iW__BtkcKQAeu9aFiq50EXa0uR2gG284/VH_SjjMgVbAC7ctpNTCzPo0GM1clN1ZJ/vGF7SypaHhU.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F95bVPRU6uOeB/BkoPwtPp0bvwRcJaqlrLPI26Ll4g2waf/OcDZXpk5GwWsVVOJKjgIl2eTxhbMeuz_/Bqg7rR5j9P4SxD4NwGWOxadd5zsev1V1/pzR8V19sMkbJ3L0LmqfkepafkR0W8Gbb/hkWZZirt-td2IGvr0oGrbTGYuqMTSFEK/XyyejqZUa8LtZ0_tBDEYPc805EUOvPrD/JOYxNDmb3WPMAv_3SaUmOcPGG37LelTI/39lBBlVOwJ3n2sUvCfX42rrLyy40889H/xSzSZWJied22E0lcRs-cdy25kklMe-MZ/IxxGFYmMkvllPovYA0kgVnHvhpCX1P8H/8ZNrBkCcltg.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F91rDtLi9biYj/R060qbEArv3fjP9_PzcWtw2MFVZItRTg/1d8hbKtUSt1v_q_LquXl9uJ9g80k4suW/iFZAATeKtM276dkRXt03AmN5MnbRrrVQ/HaQFBgG21L_5FEr2UWZtblQ8OEVuVrjS/NyTL59AAbNDzbk2QQb9Zmnom9gIGuouU/WwlK-NUPxh1VbrBjeHwfPrITB8DrHU3K/k74CAxwxzFxDdTP0VJenBiioHsVcsSun/Iae7lnMsmWMw06qg0yEQwb2QzCrD-l2q/5kHYri2-i55fovtlwR7Pm6-wDC5gM9fu/2slYj0vs-JbpQm6FsFoxDpRQ3b9orCq-/LTSvnPcU7OA.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92mrwBeweDwd/3YcH41dSOvx9Fsz-MrbOg6FFB7gRefFo/wAE_SodXd-0vbXoCrLw04URFhB31-GNS/Jy8WIbodKjULIfQNARyTU2_H2m0yNlCN/5plAB6VwAnTGUORQW5sdr-zAJRFqR6IN/Y4ubUaipLs_gPfSL_eVPkeo4Q8pdsYct/u7MsvHHk1sBthafyYfVmyYlMPMrQtJOk/puU09GbSU3Q5nrNglIl6oY2tCPRGAimy/P-gXfg7Xuj_jq_u4fVWFNYKUzjEHH4HW/eldS4jOw2qiNkTAADsHJrD3WuXVdDEwB/_z7ZcaTvcliElsBOMlY-aRU_BrsSzvlD/pIEsQ-yfUx0.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92mrwBeweDwd/3YcH41dSOvxttsLXGFukE0VZW0dMWnV1/qR0g7Od35ttU4ejlaxic2T2_6lWLqci6/8qJgOWpXBn8bcjzn4TNiirWkhJC5jqMK/doNSXA8PoHbkmLdZyZehReN7RsmHTYOF/ZEUkgvlYBuT6_5AlAgc39i1Nd8hcNHW5/SLhhTqFnkdp5Jl3Yh1MWYAce39CM8PF3/lvYbRGeQViSsJlcyT9M6mwSoxKraxrBO/44oxdI8mGCEDT8YlUAHwabjZn2m7FEnG/CLevpg6ltrgSy24-RAW4IoUH0LZuq1Cb/8WD5wJilAUt23_6-jeReOScXtsXP9wyV/zqfOpat4P7A.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92mrwBeweDwd/3YcH41dSOvwOoieHEZynCstMCx7u4HMH/JQtmzfOUMqeCCMxvVpgGgtv6Ibaq6BmJ/Za6Vi7PRbDOL_bSRBwjhhmDGZT3jFqB8/mKkQHqDiMdd6TDS6HPecCPsw9mJBOK2e/DtpXVOPr1JVMnmU3DZdYP3TYpvFfsScI/4y1p-JKHU0XHn5z7v-7Lo5AFJHymnkFL/qjfT8ehNqbCqMlj6ulVbcm0TXYi8KbNy/JNEx4Ou87Z66TAcG-6KjmCB7xmImScsb/590QUhWmWlc6CXSV33XCH0qqcxeRBf8p/L1dXKJsLwNUseFXUHqQfNz2TCYBYq9_j/oYdxKyGOW7I.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92mrwBeweDwd/3YcH41dSOvyDSI5jeGfiG8rY97p5bKEC/yilHAb98bJJLODZcSlQElMNP3icNmlan/UQEzaG7pj5J8Yoxto4dL73DJdVn9WCOQ/pMsfXoSvJ0Iu9KL13JUAgWmm8X4YPSov/Qhmh3L3_bx6QBJwtdTeMVBZ0bqMuFYa7/70E_wXM7QcDQA6zYLpYJs0kudZRihXmi/aDjxiVQL5AvHmm648ZY6Qe-_0h1E9Pta/jOaX0Rw1RVwU5eHauhflkNHnX90tq3m0/I8IawN9D40Rc2Z-dlLkyB9CAhwwUiYCq/xC_7XF1ucNn82hokJ4MzaWY-pEmI0RKL/r8JiTCdDjqY.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92mrwBeweDwd/3YcH41dSOvz-KP8vO-9RSGupOowv5LdY/VN4LzaZ48UXHmgr0M3buEW6nyuT75dYt/Xhgct7qoc6LyL6fbzxZYwLKNr43Ceiwi/XuzEJnko7h9_nNtU7VxJ8lBLq-nPCvOo/28jFaTwMQBO9_7x2UhHBJCdmow-VqW8g/s3ntQchxmmz2q0vvC3x8TJ_uOJLRDkun/kzpIwPjEJ9kY-a4M2KtLM3IflMQVHHVc/ssgb09hT3vXSFyrNOT-P8SspiMi4fscL/M4aqrAAGVBYEaNGo6z7j4WxV7fvkjtgv/FCV9-cTv0Kqebj5bo_kgDytxNAYFJJL3/IrG_6PcMqCM.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F92mrwBeweDwd/3YcH41dSOvzAAt1w-pf_REhDJC_rawrv/ZJ_l4PM-s3AwetmZsp2Mtyslcz7qmITh/5FoFrdGqICKoJFkMMDBVcReucSQFOEjs/H2rD_TfwedzVV8P6QiSqw1Ik1_wtD7mp/GLazkkknDu2jjdLHTZ8zM9MegdW1Lu2I/x-ff1kOTYRpi_---fmHL_RBWJgNLElWU/SHsN-e0M-dYd0yWx4yFI5Eolz4qh3loj/Rek7HkAYrw2vjdFQTQ5EyjahC2ZfIeN2/18-exFTk5osh4flohwbAuDDO1xaKOie6/kkvlI2wcdsWSt9F_ftTZ74qmkm1G3qZl/oB1pD-KT1QI.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9yYiOVLStfcq/Co4for_lQMuERK94RjyJbXgfeXYDAdIl/J-DMeXBTlM0G8rbxomKviCANsSnJySc9/pfer-uIIdbPAehyw_7zzYT1G73c66MrM/wgCBLvxraoIkIZ4QlhqFD0_bxhq3TJkY/THB-rCXCDdtQTEE4gHfAvhfIbfWjmoFj/c7TTY5IMMdKFClRXhcgryCOfsLAn05P5/uPW5BIyGBp5KsspEMImcEZ5TENf5rD-9/N4xflS_wOTa-kPxq2y4eN7eUkbMyrumR/lj2nVzfhweFckazN_EBZjlWR7m6autFH/7tFfdcQt1W1sn_DcucFhzI4x7sZS_Egz/J_39im-d-l4.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9yYiOVLStfcq/Co4for_lQMu70u6xhrtML6JMcmLOGhJz/m8wljrzuFyKuhz2pPu2VeA6iQl3v44Jp/J7VRQrWkPD5gOdQdlLedVE8nIibMDicL/NvhjhtaQAQEaMsM4kcUII0x0wnv50nsc/_ZpPueCvqBnzcFEF5iauRTkMMhO3Cikf/8hVzW2DvzJEMjIyEFDgT1BnOA_LmMcw4/A9x4K2-3xsJHmec-z44Uzm2vxtCXiPzX/LYAV6_Q7X8DoJUvPXUQhimFOWiuDprLU/TViu87T02ZSb8isLskW2pgM6nOuOxsbq/39Axf5QUQh-VgpxL7hjC_cRppvS6QDi0/0q6tO-wTlew.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9yYiOVLStfcq/Co4for_lQMvykSHEzvdshsxOtDJVUaeu/9HZKDfv-1e9w8HtpnvdYX8z0lusXpVqn/1MEyxKKrTwR9vxaZhF2-XHqUbceobNVJ/egS2zApogmJf-Ia8fNty59x1lDAOoxkw/2sz7_u2YvI7LWPwc4TsH579KtifJwcSI/CPoRbb-x5NTkWq1e9J-AvbJrkQRhBhou/kW7as-7GIucWkU1tEerf89eQgYySbGw1/kG2xUI96eugJB991LcED14JLXi82PjQX/xR6oXNFm0rZ8LDt2wbnlB0OFI5piY783/iAN2129wZz-1TsTj33F_SBhs2j5Lujtu/ZOkHK1Ue_9k.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9yYiOVLStfcq/Co4for_lQMuubkJ3wC8sHxOfqICOUCp0/u9IlaUB5fhMTdSTP4V8KQsUumBDm9fme/zXv8mqhsX0M360ZZ2EBfW8rKKmcRxl8L/uzNc9Jfi5QFtQ21czPLjwyHQ7jXLxg7W/s7lZ2L7PZqkxPaiOURrj2OW6NLVYXx-f/nD2lS8yiNJtZ7YObCas0oh22IaszPwhL/E_PEvd8XJeE4LrP1QoXDB8rrNvfQJpvk/qGkr-Zd6_-bhG4aR6JjKMQRxfPHROWMz/4mtwvefXr9i2yDlYrMnXz_IO8hwMAfMO/AhgpBCEcdqCsDexslKJuG3eXRGd8_qQa/rWWXos_qHvU.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F93gGPdA4zp7n/aEi6TMFm6-cB1xN7itDQrzNtxb4NOX_D/bZIkgZmEGBxPRCS9A-5AKz8IK82mYJc3/VUAiUzDEnNMasXVfaa9PBh9ViVLdCsts/ze1fVjX-ppkK8eBY9k4m3wSh7s1H2hpu/GhMV2Eik3pxADm2Z_IutTHalUM0QnNkp/afu_8lzwaadsSn5ZNMmOBHprhw5qbAa1/cUCJJaI4Yv-HbqKLzq09alKyOys31_fR/3L5eqVNSoS_k9cI97UmcsM6AWHNkN0wp/yv0Su6LdwWJioDJrY264xJzgi5BsY43n/JckskjIJD9e8bj9oHlCRl189NrGeSuSU/mdXkTzawJTk.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F93gGPdA4zp7n/aEi6TMFm6-dhf2-Bd7nCWlIWFtB7B1HM/iIps-FbT-ZY7uyoaLHujneOva2tT6YxR/tjHK7_5T4_NsMQjJf1nw1x0HmHONXLIK/DHm2DGKpRmYCkW-kj9z4ier-5LL_LWU5/XS6u-r2ZceWD9GlW8uEHWvjlKFDY2tUp/WhdvFVwp4MJT23-h0BbF4PwcQTpOR0F-/8QzLsWAhyz7MtH3cz8IMdhu6uV8hBzWg/wZKcg5sBx-G75MQGPd6iAHPQTXn5FImk/MhQVeTbYT9ZabIdUNhVsY0mu1cnvddqK/5Wb6YUmeTwO4kkw2fJw-HErHTg1demp9/WIe2-wVK6qc.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F93gGPdA4zp7n/aEi6TMFm6-edwpgCATx7k0mGwa4HiBGT/rXhVYeIl9Ig92dBMCAb8GvvFBkKybUEy/JakRHljNiIm2DKFA6o_n9L4cbWiHQDr5/-aPkRT8P1kD4XOiEsnMDvEP1qyStvsh6/DmmsU7gZcRFVGPcDriuixuMx7kItOthj/GamlK9_YCZFHEavvg2x6hcYw0FNRMAJU/064b4fuybnKJwcRkk0IxKYM3xXVznk6C/rbqPErhZfj26w3zrpOm-lctVxZU1sqty/JRNLsfvchZMpytXmVQJKCt281cpPrFDA/95f3TDs3dr2CZ1SQkQ1N1GkIxyO2uK7Y/f5ITnGtkR_I.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F93gGPdA4zp7n/aEi6TMFm6-fXmOlwKqX0z17OtNJCkGhv/bZdFZMSKWDBrJksoBWgGaTkkjV1BDeCO/OEsn70jze7XjEqI_ryPD2NCU4M6DHUJB/SwbeItyQ7Xajkt8ZTDk464QL0KN9lMbm/0vxdBCKl6T-J9lr_MH1MF6z5ODBxrddg/2AIweYbPtEQXtMSDse4NDlbH0NiGW7a5/MfuNRvse1kNPJROWI2rsTezUkDUGh2A5/jDqPhEgCZVXnQdfpCTGmtV_S54_D7thw/ng3xMS6mNnVW-MEXxxXUSJg55wespa5E/_bPlmTg16jnEPPOI8dYK6tx-q5jOGAHe/tZoTugx9l_E.jpg', caption: '', by: '' },
  { image: 'https://im-sl-cf.wfolio.photo/x/KfN2JhbB89-m6UeUSQ-43b-4LTDPyZVn/q6sVLUvjujnOk6mXbO2srbIKpPlcOqy0/t7rVx8PT5NFW95R5iPfYgBdCvXqdZSYC/zyAGIGx14QnH8prwkbZ-T_VQC0dpw9Hp/imD7pN62XUepN3NSIwunZtqBRx2wjcu_/KYokswlxnbXYgM8NfRmNMFc953YL6vQ5/Xgk0pEqEpf7de2DIV9JSjF5vRP3FdQDQ/FCe8OAwVVwWtAMqFV_A_vsI64m9j2q7i/8VBpwcoIolqBhxpuzt8F9wQnLGomFPS4/tkPm77kmjDayJOII-MpkgFGFvoh3yKVs/QK3TtOxUDVyd-WaNnsCmmfY_R35w-Jlm/R_baBDFZRaGCxFXkWt9dRmmJPX10fRAL/wZGiyl46qptLyDjK1L4INZm4Gv5uipUD/KErpAOdjNZvEY5x9psMO8x1MiHxkUk2L/SeADvm3Pj78HSjA8aCu-mF7jMZQ9e8Qn/o4JrvkovwBw6qfaxVuGy4nu2H0JISnGh/igfnjTmfr1hRN1fd1N8QDMoL6t8deVvU/HrB2Z5x9CF8f97cqGDABiiJD-FNLp3XK/sIkJmDkZw5fZvyjexzeifWu3TMLSnysQ/c1AmhA55U4E.jpg', caption: '', by: '' },
];

const MEMORY_REEL_ID = 'memoryReel';
const MEMORY_QUOTES_ID = 'memoryQuotes';
const MEMORY_PREV_ID = 'memoryPrev';
const MEMORY_NEXT_ID = 'memoryNext';
const MEMORY_EMPTY_TEXT = 'Memories are being gathered. Check back soon.';
const MEMORY_MISSING_TEXT = 'Engagement Photo';
const COUPLE_LABEL = 'Sakshi & Prathamesh';
const FAMILY_FRIENDS_LABEL = 'Family and friends';
const COUPLE_COUNT = 5;
const AUTO_ADVANCE_MS = 3000;
const QUOTE_EVERY_FRAMES = 5;
const INTERACTION_RESUME_MS = 12000;

/** Quotes under the reel — advance roughly every 5 photo frames. */
const MEMORY_QUOTES = [
  'The people who made Premiere Night feel like home',
  'Both families, one frame, endless blessings',
  'Family squad on full volume — smiles, hugs, and high-fives',
  'Lights, laughter, and the night nobody wanted to end',
  'Generations gathered, hearts full, cameras clicking',
];

function shuffleMemories(photos) {
  const items = photos.slice();
  for (let i = items.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const swap = items[i];
    items[i] = items[j];
    items[j] = swap;
  }
  return items;
}

function withMemoryLabels(photos) {
  // Label by original category first, then shuffle so couple shots are mixed in.
  const labeled = photos.map((photo, index) => ({
    ...photo,
    by: index < COUPLE_COUNT ? COUPLE_LABEL : FAMILY_FRIENDS_LABEL,
  }));
  return shuffleMemories(labeled);
}

function markMemoryMissing(frame) {
  frame.classList.add('is-missing');
  frame.dataset.placeholder = MEMORY_MISSING_TEXT;
}

function applyPhotoOrientation(card, img) {
  if (!img.naturalWidth || !img.naturalHeight) {
    return;
  }
  // Shared 2/3 film window for every card (same layout as frames 1-4).
  // Images use CSS object-fit:contain so people are never cropped.
  const isLandscape = img.naturalWidth >= img.naturalHeight;
  card.classList.toggle('is-landscape', isLandscape);
  card.classList.toggle('is-portrait', !isLandscape);

  const photo = card.querySelector('.memory-photo');
  if (photo) {
    photo.style.aspectRatio = '';
  }
}

function createMemoryPhoto(memory, card) {
  const frame = document.createElement('div');
  frame.className = 'memory-photo';

  if (!memory.image) {
    markMemoryMissing(frame);
    return frame;
  }

  const img = document.createElement('img');
  img.src = memory.image;
  img.alt = memory.by || 'Engagement memory';
  img.loading = 'lazy';
  img.decoding = 'async';
  img.referrerPolicy = 'no-referrer';
  img.addEventListener('load', () => applyPhotoOrientation(card, img));
  if (img.complete) {
    applyPhotoOrientation(card, img);
  }
  img.addEventListener('error', () => {
    img.remove();
    markMemoryMissing(frame);
  });
  frame.appendChild(img);
  return frame;
}

function createMemoryCard(memory) {
  const card = document.createElement('figure');
  card.className = 'memory-card';

  card.append(createMemoryPhoto(memory, card));

  if (memory.by) {
    const caption = document.createElement('figcaption');
    caption.className = 'memory-caption';
    const by = document.createElement('span');
    by.className = 'memory-by';
    by.textContent = memory.by;
    caption.appendChild(by);
    card.appendChild(caption);
  }

  return card;
}

function createEmptyMemoryMessage() {
  const message = document.createElement('p');
  message.className = 'memory-empty';
  message.textContent = MEMORY_EMPTY_TEXT;
  return message;
}

function renderMemoryReel(reel, memories) {
  reel.textContent = '';

  if (!memories.length) {
    reel.appendChild(createEmptyMemoryMessage());
    return [];
  }

  const track = document.createElement('div');
  track.className = 'memory-track';
  const set = document.createElement('div');
  set.className = 'memory-set';
  memories.forEach((memory) => {
    set.appendChild(createMemoryCard(memory));
  });
  track.appendChild(set);
  reel.appendChild(track);
  return Array.from(set.querySelectorAll('.memory-card'));
}

function renderMemoryQuotes(rail, quotes) {
  rail.textContent = '';
  return quotes.map((text, index) => {
    const item = document.createElement('p');
    item.className = 'memory-quote-item' + (index === 0 ? ' is-active' : '');
    item.hidden = index !== 0;
    item.textContent = text;
    rail.appendChild(item);
    return item;
  });
}

function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function createReelController(reel, cards, quoteItems) {
  let index = 0;
  let autoTimer = null;
  let resumeTimer = null;
  let quoteIndex = 0;

  function clampIndex(next) {
    if (!cards.length) {
      return 0;
    }
    return (next + cards.length) % cards.length;
  }

  function updateQuote() {
    if (!quoteItems.length) {
      return;
    }
    const nextQuote = Math.floor(index / QUOTE_EVERY_FRAMES) % quoteItems.length;
    if (nextQuote === quoteIndex && quoteItems[quoteIndex].classList.contains('is-active')) {
      return;
    }
    quoteItems.forEach((item, itemIndex) => {
      const active = itemIndex === nextQuote;
      item.classList.toggle('is-active', active);
      item.hidden = !active;
    });
    quoteIndex = nextQuote;
  }

  function goTo(nextIndex, { user = false } = {}) {
    if (!cards.length) {
      return;
    }
    const previous = index;
    index = clampIndex(nextIndex);
    const wrapped =
      (previous === cards.length - 1 && index === 0) ||
      (previous === 0 && index === cards.length - 1);
    const card = cards[index];
    const behavior = prefersReducedMotion() || wrapped ? 'auto' : 'smooth';
    const reelRect = reel.getBoundingClientRect();
    const cardRect = card.getBoundingClientRect();
    const delta =
      cardRect.left + cardRect.width / 2 - (reelRect.left + reelRect.width / 2);
    reel.scrollBy({ left: delta, behavior });
    updateQuote();
    if (user) {
      pauseAuto();
      scheduleResume();
    }
  }

  function next(user = false) {
    // After the last photo, roll back to the first.
    goTo(index + 1, { user });
  }

  function prev(user = false) {
    // From the first photo, wrap to the last.
    goTo(index - 1, { user });
  }

  function pauseAuto() {
    if (autoTimer) {
      window.clearInterval(autoTimer);
      autoTimer = null;
    }
  }

  function scheduleResume() {
    if (resumeTimer) {
      window.clearTimeout(resumeTimer);
    }
    resumeTimer = window.setTimeout(() => {
      startAuto();
    }, INTERACTION_RESUME_MS);
  }

  function startAuto() {
    pauseAuto();
    if (prefersReducedMotion() || cards.length < 2) {
      return;
    }
    autoTimer = window.setInterval(() => next(false), AUTO_ADVANCE_MS);
  }

  function syncIndexFromScroll() {
    if (!cards.length) {
      return;
    }
    const reelRect = reel.getBoundingClientRect();
    const center = reelRect.left + reelRect.width / 2;
    let closest = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cards.forEach((card, cardIndex) => {
      const cardRect = card.getBoundingClientRect();
      const cardCenter = cardRect.left + cardRect.width / 2;
      const distance = Math.abs(cardCenter - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closest = cardIndex;
      }
    });
    if (closest !== index) {
      index = closest;
      updateQuote();
    }
  }

  let scrollSettleTimer = null;
  reel.addEventListener(
    'scroll',
    () => {
      if (scrollSettleTimer) {
        window.clearTimeout(scrollSettleTimer);
      }
      scrollSettleTimer = window.setTimeout(syncIndexFromScroll, 80);
    },
    { passive: true }
  );

  reel.addEventListener(
    'pointerdown',
    () => {
      pauseAuto();
      scheduleResume();
    },
    { passive: true }
  );

  updateQuote();
  goTo(0, { user: false });
  startAuto();

  return { next, prev, pauseAuto, startAuto };
}

function initMemoryReel() {
  const reel = document.getElementById(MEMORY_REEL_ID);
  const quotesRail = document.getElementById(MEMORY_QUOTES_ID);
  const prevBtn = document.getElementById(MEMORY_PREV_ID);
  const nextBtn = document.getElementById(MEMORY_NEXT_ID);

  if (!reel) {
    return;
  }

  const cards = renderMemoryReel(reel, withMemoryLabels(MEMORIES));
  const quoteItems = quotesRail ? renderMemoryQuotes(quotesRail, MEMORY_QUOTES) : [];
  const controller = createReelController(reel, cards, quoteItems);

  if (prevBtn) {
    prevBtn.addEventListener('click', () => controller.prev(true));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => controller.next(true));
  }

  reel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      controller.prev(true);
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      controller.next(true);
    }
  });
}

document.addEventListener('DOMContentLoaded', initMemoryReel);
