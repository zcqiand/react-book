        if (resource === "parameters") {
          // 契约 list 仅支持 keyword/sourceType——专项/项目/标准三维筛选用
          // link 端点在客户端组合（交集）。
          const res = await inspectionDictionaryListParameters({
            page: 1,
            pageSize: 500,
            keyword: kw,
          });
          let rows = (res.data?.items ?? []).map(toRow);
          if (specialtyFilter) {
            const objRes = await inspectionDictionaryListObjects({
              page: 1,
              pageSize: 500,
              inspectionSpecialtyCode: specialtyFilter,
            });
            const objectCodes = new Set((objRes.data?.items ?? []).map((o) => o.code));
            const linkRes = await inspectionDictionaryListObjectParameterLinks({});
            const paramCodes = new Set(
              (linkRes.data?.items ?? [])
                .filter((l) => objectCodes.has(l.inspectionObjectCode))
                .map((l) => l.inspectionParameterCode),
            );
            rows = rows.filter((r) => paramCodes.has(r.code));
          }
          if (objectFilter) {
            const linkRes = await inspectionDictionaryListObjectParameterLinks({
              inspectionObjectCode: objectFilter,
            });
            const paramCodes = new Set(
              (linkRes.data?.items ?? []).map((l) => l.inspectionParameterCode),
            );
            rows = rows.filter((r) => paramCodes.has(r.code));
          }
          if (standardFilter) {
            const linkRes = await inspectionDictionaryListStandardParameterLinks({
              inspectionStandardCode: standardFilter,
            });
            const paramCodes = new Set(
              (linkRes.data?.items ?? []).map((l) => l.inspectionParameterCode),
            );
            rows = rows.filter((r) => paramCodes.has(r.code));
          }
          setItems(rows);
          setTotal(rows.length);
          return;
        }