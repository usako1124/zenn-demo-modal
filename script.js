const useModal = () => {
    /**
     * モーダル開くボタンのクリックイベントを設定する
     */
    const initClickModalOpenButton = () => {
      // ページ内のすべてのモーダルを開くボタンを探す
      const btns = document.querySelectorAll('.js-modal-open-btn');
  
      // ボタンが見つからなかったら何もしない
      if (btns.length === 0) return;
  
      // 見つかったボタンそれぞれにクリックイベントを設定する
      btns.forEach((btn) => {
        btn.addEventListener('click', () => {
          // ボタンに設定されているモーダルのIDを取得する
          const id = btn.getAttribute('data-id');
  
          // IDが設定されていなかったら何もしない
          if (id === null) return;
  
          // 指定されたIDのモーダルを開く
          openModal(id);
        });
      });
  
      // モーダル閉じるボタンのクリックイベントを設定する
      initClickModalCloseButton();
    };
  
    /**
     * 指定されたIDのモーダルを開く
     * @param id - 開くモーダルのID
     */
    const openModal = (id) => {
      // IDでモーダル要素を取得する
      const dialog = document.getElementById(id);
  
      // モーダルが見つからなかったら何もしない
      if (dialog === null) return;
  
      // モーダルを表示する（ブラウザのネイティブ機能を使用）
      dialog.showModal();
    };
  
    /**
     * モーダル閉じるボタンのクリックイベントを設定する
     */
    const initClickModalCloseButton = () => {
      // ページ内のすべてのモーダル要素を探す
      const dialogs = document.querySelectorAll('.js-modal');
  
      // モーダルが見つからなかったら何もしない
      if (dialogs.length === 0) return;
  
      // 見つかったモーダルそれぞれにクリックイベントを設定する
      dialogs.forEach((dialog) => {
        dialog.addEventListener('click', (event) => {
          // クリックされたモーダルのIDを取得する
          const id = dialog.getAttribute('id');
  
          // IDが設定されていなかったら何もしない
          if (id === null) return;
  
          // モーダルを閉じる処理を実行する
          closeModal(id, event);
        });
      });
    };
  
    /**
     * 指定されたIDのモーダルを閉じる
     * @param id - 閉じるモーダルのID
     * @param event - クリックイベント
     */
    const closeModal = (id, event) => {
      // クリックされた要素を取得する
      const target = event.target;
      // フォームの外側（背景部分）をクリックしたかどうかを判定する
      const isClickOutsideForm = target && !target.closest('.js-modal-form');
  
      // フォームの外側をクリックした場合のみ、モーダルを閉じる
      // （フォーム内をクリックした場合は閉じない）
      if (isClickOutsideForm) {
        // IDでモーダル要素を取得する
        const dialog = document.getElementById(id);
  
        // モーダルが見つからなかったら何もしない
        if (dialog === null) return;
  
        // モーダルを閉じる
        dialog.close();
      }
    };
  
    // 外部から使える関数を返す
    return {
      initClickModalOpenButton,
    };
  };
  